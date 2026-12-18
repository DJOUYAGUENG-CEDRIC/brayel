export const ASSISTANT_NAME = 'Lionel PCS';
export const FIRST_DEPOSIT = '1 000 FCFA';
export const AVATAR_URL = process.env.NEXT_PUBLIC_AVATAR_URL || '/pcs.jpg';
export const AUDIO_URL = process.env.NEXT_PUBLIC_WELCOME_AUDIO_URL || '/welcome.ogg';
export const WHATSAPP_URL = process.env.NEXT_PUBLIC_WHATSAPP_URL;

const STANDARD_CODE = 'BIL55';

export const PLATFORMS = [
  { name: '1xBet', url: 'https://reffpa.com/L?tag=d_3223047m_97c_magasco_start_0126_cm&site=3223047&ad=97', code: STANDARD_CODE },
  { name: 'Winwin', url: 'https://refpa34683.com/L?tag=d_5540602m_94904c_&site=5540602&ad=94904', code: STANDARD_CODE },
  { name: 'Linebet', url: 'https://lb-aff.com/L?tag=d_3114925m_22611c_site&site=3114925&ad=22611&r=registration', code: STANDARD_CODE },
  { name: 'Paripesa', url: 'https://paripesa.bet/45pn', code: STANDARD_CODE },
  { name: 'Melbet', url: 'https://refpa3665.com/L?tag=d_5818670m_66335c_&site=5818670&ad=66335', code: '22DOP' },
];

export const PLATFORM_REGISTRATION_DETAILS = PLATFORMS
  .map(({ name, code, url }) => `**${name}** · Code promo **${code}**\n\n${url}`)
  .join('\n\n');
export const DEPOSIT_REMINDER = `Premier dépôt : **${FIRST_DEPOSIT} minimum**.`;
export const WELCOME_MESSAGE = `Bienvenue chez ${ASSISTANT_NAME} ! 👋 Écoute d’abord le vocal ci-dessous, puis pose ta question.`;
