/** The product name. Change it here to rename the product everywhere on the site. */
export const PRODUCT = "Aptilune";
export const TAGLINE = ["Learn", "Interact", "Grow"];
/** One line for search engines and link previews. */
export const DESCRIPTION =
  "Aptilune is an AI learning company. Our AI turns the handbooks, slides and policies you already have into narrated courses people actually finish, with an AI tutor that answers from your own pages. For companies, schools, universities and training providers.";

/**
 * The Aptilune logo files (public/aptilune), from the Moonlit Path logo pack: a crescent moon for
 * guidance, a winding path for the learning journey, and a star for understanding and achievement.
 */
export const LOGO = {
  /** The symbol alone, 320 by 373. */
  symbol: { src: "/aptilune/symbol.png", width: 320, height: 373 },
  /** Symbol and name, with a white name, for dark backgrounds. 960 by 321. */
  onDark: { src: "/aptilune/logo-on-dark.png", width: 960, height: 321 },
  /** Symbol and name, with a dark name, for light backgrounds. 960 by 329. */
  onLight: { src: "/aptilune/logo.png", width: 960, height: 329 },
  /** Symbol, name and tagline, for dark backgrounds. 1100 by 392. */
  taglineOnDark: { src: "/aptilune/logo-tagline-on-dark.png", width: 1100, height: 392 },
} as const;

/** The learning app itself (the Aptilune repository). Set APP_URL in .env to its address. */
export const APP_URL = (process.env.APP_URL || "http://localhost:3002").replace(/\/$/, "");
/** Where customers sign in. */
export const SIGN_IN_URL = `${APP_URL}/sign-in`;
/** The app's self-serve product tour for prospects: a short form, then guided tours. */
export const TOUR_URL = `${APP_URL}/explore`;

/** The assistant that answers learners' questions by voice or text, and what people say to call it. */
export const ASSISTANT = `${PRODUCT} Assistant`;
export const WAKE_WORDS = `Hey ${PRODUCT}`;
