import { ASSISTANT_NAME, DEPOSIT_REMINDER } from './config.js';

const PARTNER_QUESTIONS = /\b(inscri\w*|enregistr\w*|comptes?|liens?|urls?|codes?|promos?|promotion\w*|bonus|bookmakers?|plateformes?|sites?|chois\w*|rejoind\w*|utilis\w*)\b/;
const ACCESS_QUESTIONS = /\b(pronos?|pronostic\w*|prediction\w*|conditio\w*|acces|depot\w*|recharg\w*|depos\w*|minimum)\b/;
const COUPON_QUESTIONS = /\b(?:coupons?|grosses? cotes?)\b/;
const SUPPORT_QUESTIONS = /\b(retrait\w*|kyc|bloqu\w*|refus\w*|erreur\w*|probleme\w*|echou\w*|deja|credit\w*|invalide|marche pas|fonctionne pas|identite|oubli\w*)\b/;
const PLATFORM_NAMES = /\b(?:1\s*x\s*bet|win\s*win|line\s*bet|pari\s*pesa|mel\s*bet)\b/g;

export function registrationReply(message) {
  const question = message.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  if (SUPPORT_QUESTIONS.test(question)) return null;

  const withoutPlatform = question.replace(PLATFORM_NAMES, '');
  const platformOnly = withoutPlatform !== question && /^(?:et\s+)?[\s?!.]*$/.test(withoutPlatform);
  if (PARTNER_QUESTIONS.test(question) || platformOnly) {
    return `Pour t’inscrire, ouvre le lien de ta plateforme ci-dessous, crée ton compte et saisis le code indiqué avant de valider.\n\n${DEPOSIT_REMINDER}`;
  }

  const asksAboutCoupons = COUPON_QUESTIONS.test(question);
  if (asksAboutCoupons || ACCESS_QUESTIONS.test(question)) {
    const content = asksAboutCoupons ? `aux coupons grosse cote ${ASSISTANT_NAME}` : `aux pronostics ${ASSISTANT_NAME}`;
    return `Pour avoir accès ${content}, inscris-toi sur l’une des plateformes ci-dessous avec le code promo indiqué, puis effectue ton premier dépôt. Les deux conditions sont obligatoires. ⚽\n\n${DEPOSIT_REMINDER}`;
  }

  return null;
}
