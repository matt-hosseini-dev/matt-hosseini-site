/**
 * Testimonials.
 *
 * `recommendations` are real, public LinkedIn recommendations, quoted word for word (excerpts, joined without a cut mark), except that the
 * name the writer used is replaced with "Matt", the name Matt goes by now
 * (source: LinkedIn data export, Recommendations_Received.csv). Do not edit the quotes.
 *
 * `avatar` is an optional photo path under /public (for example "/img/people/amir-gorji.jpg").
 * Until it is set, the card shows the person's initials in a round placeholder.
 *
 * `clientRatings` are 5-star client ratings Matt reported. Their quote stays null
 * until the client sends or approves the exact wording. Never write a quote for them.
 */
export type Recommendation = {
  name: string;
  title: string;
  company: string;
  relation: string;
  quote: string;
  avatar?: string;
};

export const recommendations: Recommendation[] = [
  {
    name: "Mahdi Ta'ala",
    title: "Senior Frontend Developer",
    company: "Hesaba",
    relation: "Worked together for two years on Satek",
    quote:
      "I had the pleasure of working directly with Matt for about two years on the Satek project, where his expertise and leadership made a significant impact on our success. During that time, he developed more than two React Native apps for both iOS and Android, as well as several desktop apps for macOS, Windows, and Linux.",
  },
  {
    name: "Amir Gorji",
    title: "Senior Software Engineer",
    company: "Danske Bank",
    relation: "Worked together for six months",
    quote:
      "He is knowledgeable in the field of front-end development, continuously learning, and open to discussions and feedbacks. He approaches challenges with curiosity and is willing to explore new ideas.",
  },
  {
    name: "Hamed Shaabani",
    title: "Frontend Developer",
    company: "",
    relation: "Colleague",
    quote:
      "Matt is a true master in coding, known for crafting clean, efficient code and delivering user-focused solutions. His expertise and mentorship have been invaluable, making him an exceptional developer and leader.",
  },
];

export type ClientRating = {
  name: string;
  role: string;
  company: string;
  project: { en: string; de: string };
  rating: 5;
  quote: { en: string; de: string } | null;
  avatar?: string;
};

export const clientRatings: ClientRating[] = [
  {
    name: "Mike Hosseini",
    role: "Founder",
    company: "Coffee",
    project: {
      en: "Collaboration app: live meetings, chat, tasks and scheduling (React, TypeScript, Electron)",
      de: "App für Teamarbeit: Live-Meetings, Chat, Aufgaben und Terminplanung (React, TypeScript, Electron)",
    },
    rating: 5,
    quote: null,
  },
  {
    name: "Shadi Farahani",
    role: "Founder",
    company: "Shadii Trading",
    project: {
      en: "Trading education platform: VIP subscriptions, ticketing, admin panel and a page builder (Go, Nuxt)",
      de: "Plattform für Trading-Weiterbildung: VIP-Abos, Ticketsystem, Adminbereich und Seitenbaukasten (Go, Nuxt)",
    },
    rating: 5,
    quote: null,
  },
];
