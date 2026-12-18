# Brayel

Assistant de pronostics sportifs en français, basé sur le projet Lionnel_PCS.

## Démarrage

1. Installe les dépendances avec `npm ci`.
2. Pour activer les fonctions ci-dessous, copie `.env.local.example` vers `.env.local` et renseigne les variables concernées.
3. Lance `npm run dev` et ouvre [localhost:3000](http://localhost:3000).

Le chat répond aux questions courantes sur les inscriptions, les codes et le premier dépôt
dès le démarrage. `MISTRAL_API_KEY` active les réponses aux autres questions.

Associe `DATABASE_URL` à une base Neon dédiée à Brayel pour conserver les conversations.
Définis `ADMIN_PASSWORD` pour ouvrir le tableau de bord à l’adresse `/admin`.

Dépose l’image de profil dans `public/avatar.jpg` et le vocal d’accueil dans
`public/welcome.ogg`. Pour utiliser d’autres noms ou formats, renseigne
`NEXT_PUBLIC_AVATAR_URL` et `NEXT_PUBLIC_WELCOME_AUDIO_URL` dans `.env.local`.
Pour un fichier local, indique son chemin depuis `public`, par exemple `/accueil.mp3`.
Renseigne `NEXT_PUBLIC_WHATSAPP_URL` pour afficher le bouton de la chaîne WhatsApp.

Les liens d’inscription, les codes et le premier dépôt sont définis dans `lib/config.js`.
