import { Mistral } from '@mistralai/mistralai';
import { SYSTEM_PROMPT } from '@/config/systemPrompt';
import { PLATFORMS, PLATFORM_REGISTRATION_DETAILS } from '@/lib/config';
import { sql, ensureTables } from '@/lib/db';
import { registrationReply } from '@/lib/registration';

const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_LENGTH = 20;

export async function POST(request) {
  const { message, history, sessionId } = (await request.json().catch(() => null)) ?? {};

  if (!message || typeof message !== 'string' || message.trim() === '') {
    return Response.json(
      { error: "Le champ 'message' est requis et ne peut pas être vide." },
      { status: 400 }
    );
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return Response.json(
      { error: `Le message ne doit pas dépasser ${MAX_MESSAGE_LENGTH} caractères.` },
      { status: 400 }
    );
  }

  const question = message.trim();
  let answer = registrationReply(question);
  const apiKey = process.env.MISTRAL_API_KEY;

  if (!answer && apiKey) {
    const trimmedHistory = Array.isArray(history)
      ? history.slice(-MAX_HISTORY_LENGTH).filter((entry) =>
          ['user', 'assistant'].includes(entry?.role) && typeof entry.content === 'string'
        ).map(({ role, content }) => ({
          role,
          content: (role === 'assistant'
            ? content.replace(`\n\n${PLATFORM_REGISTRATION_DETAILS}`, '')
            : content).slice(0, MAX_MESSAGE_LENGTH),
        }))
      : [];

    try {
      const mistral = new Mistral({ apiKey });
      const response = await mistral.chat.complete({
        model: 'mistral-small-latest',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...trimmedHistory,
          { role: 'user', content: question },
        ],
      });
      const content = response.choices?.[0]?.message?.content;
      if (typeof content === 'string') {
        const repeatsRegistration = PLATFORMS.some(({ code, url }) =>
          content.toUpperCase().includes(code) || content.includes(url)
        );
        if (!repeatsRegistration) answer = content.trim();
      }
    } catch (err) {
      console.error('[chat] Erreur Mistral :', err.message ?? err);
    }
  }

  const fallback = 'Je peux te renseigner sur l’inscription, les codes promo et le premier dépôt. Pour un problème de compte ou de paiement, contacte le support de ta plateforme.';
  const reply = `${answer || fallback}\n\n${PLATFORM_REGISTRATION_DETAILS}`;

  if (typeof sessionId === 'string' && sessionId && process.env.DATABASE_URL) {
    try {
      await ensureTables();
      await sql`
        INSERT INTO sessions (id, updated_at, message_count)
        VALUES (${sessionId}, NOW(), 1)
        ON CONFLICT (id) DO UPDATE
        SET updated_at = NOW(), message_count = sessions.message_count + 1
      `;
      await sql`
        INSERT INTO messages (session_id, role, content)
        VALUES (${sessionId}, 'user', ${question}),
               (${sessionId}, 'assistant', ${reply})
      `;
    } catch (dbErr) {
      console.error('[chat] DB error:', dbErr.message ?? dbErr);
    }
  }

  return Response.json({ reply });
}
