import { LINKEDIN_RECOMMENDATIONS_URL } from "../../helpers/constants";

export type iTestimonial = {
  name: string;
  title: string;
  short: string;
  quote: string;
  link: string;
  /** Set when the quote is an excerpt translated into English. */
  translatedFrom?: string;
};

export const clarityCallTestimonials: iTestimonial[] = [
  {
    name: "Hannes Widetag",
    link: "https://x.com/_carlhannes/status/1830957145409442110",
    title: "Founder @ AsekioAI",
    short:
      "Just had an amazing Clarity call with Viktor. In the beginning I wasn't sure what I was asking about, but the output was a clear path forward 🚀.Sometimes you don't actually need a fully formed question, just the idea that you need help, I'm glad I made something of it",
    quote:
      "Just had an amazing Clarity call with Viktor. In the beginning I wasn't sure what I was asking about, but the output was a clear path forward 🚀.Sometimes you don't actually need a fully formed question, just the idea that you need help, I'm glad I made something of it",
  },
  {
    name: "Aleksa Simic",
    link: "https://x.com/AleksaSimic17/status/1838908713769304360",
    title: "CEO at Aetherius Solutions",
    short:
      "I didn’t realize how much I needed the clarity call until we finished with the call 🙏🏻",
    quote:
      "I didn’t realize how much I needed the clarity call until we finished with the call 🙏🏻",
  },
  {
    name: "Johan Ekroth",
    link: "https://www.linkedin.com/posts/johanekroth_ett-konstant-tillst%C3%A5nd-av-tvivel-och-os%C3%A4kerhet-activity-7238033272532811776-cLhC?utm_source=share&utm_medium=member_desktop",
    title: "Founder at Berit.ai",
    short:
      "A constant state of doubt and uncertainty. Where the solution is to act, despite these feelings. Viktor Nyblom describes it so aptly. My everyday life. And sometimes even every night. My solution is to talk about any doubts. And the best conversations are when I get a new perspective, from experiences I don't have myself. So when I tested Viktor's service Clarity Call yesterday, I got exactly such a perspective!",
    quote:
      "A constant state of doubt and uncertainty. Where the solution is to act, despite these feelings. Viktor Nyblom describes it so aptly. My everyday life. And sometimes even every night. My solution is to talk about any doubts. And the best conversations are when I get a new perspective, from experiences I don't have myself. So when I tested Viktor's service Clarity Call yesterday, I got exactly such a perspective!",
  },
];

export const founderCoachingTestimonials: iTestimonial[] = [
  // Excerpts from LinkedIn recommendations, translated from Swedish.
  {
    name: "Kalle Mobeck",
    link: LINKEDIN_RECOMMENDATIONS_URL,
    // His role when he wrote the recommendation (June 2026).
    title: "CEO & Co-founder at Align",
    translatedFrom: "Swedish",
    short:
      "Through our work, he has helped me bring out my best qualities as a leader. He has given me space for self-reflection, but also the confidence to grow into my role as a company leader. […] I wish I had had someone like Viktor by my side during my first big journey.",
    quote:
      "Genom vårt arbete har han hjälpt mig att få fram mina bästa egenskaper som ledare. Han har gett mig utrymme för självreflektion, men också tryggheten att växa in i min roll som företagsledare. […] Jag önskar att jag hade haft någon som Viktor vid min sida under min första stora resa.",
  },
  {
    name: "Ramzi Jelassi",
    link: LINKEDIN_RECOMMENDATIONS_URL,
    title: "CCO & Founder at Din Psykolog",
    translatedFrom: "Swedish",
    short:
      "Viktor is awesome! Both as a coach and as a strategic sounding board. His ability to see below the surface, ask the right questions and then quickly arrive at good, pragmatic solutions that have an effect is rare. […] Viktor helped us not just to 'talk', but to actually establish a shared language for what we expect of each other.",
    quote:
      "Viktor är grym! Både som coach och strategiskt bollplank. Hans förmåga att se djupare än ytan, ställa rätt frågor och sedan snabbt komma fram till bra pragmatiska lösningar som har effekt - är ovanlig. […] Viktor hjälpte oss att inte bara 'prata', utan att faktiskt etablera ett gemensamt språk för våra förväntningar på varandra.",
  },
  {
    name: "David Åsman",
    link: LINKEDIN_RECOMMENDATIONS_URL,
    title: "On our work with Studio Violet",
    translatedFrom: "Swedish",
    short:
      "We were looking for someone who could help us lift our gaze, challenge us and create a clearer direction. […] Through strategic advice, personal coaching and workshops adapted to our situation, he has helped us become clearer about where we are heading, but also to develop in our roles as both co-founders and colleagues.",
    quote:
      "Vi sökte någon som kunde hjälpa oss att lyfta blicken, utmana oss och skapa tydligare riktning. […] Genom strategisk rådgivning, personlig coaching och situationsanpassade workshops har han hjälpt oss att bli tydligare i vart vi är på väg, men också att utvecklas i våra roller som både medgrundare och kollegor.",
  },
  {
    name: "Simon Chobot",
    link: "https://www.linkedin.com/in/simon-chobot",
    title: "CTO @ SUNT",
    short:
      "Working with Viktor has made it so that I no longer have to constantly think about what to do next—my actions are automatically guided by the bigger goal. Working with Viktor has opened up new perspectives and given me a deeper understanding of my opportunities. He’s a great person to bounce ideas off of or use as a sounding board. I would absolutely recommend working with Viktor to anyone looking for practical, results-driven guidance.",
    quote:
      "Working with Viktor has made it so that I no longer have to constantly think about what to do next—my actions are automatically guided by the bigger goal. When I start something, it just clicks, and I work more effectively with the end result in mind. At the same time, collaborating with Viktor has opened up new perspectives and given me a deeper understanding of my opportunities. He’s a great person to bounce ideas off of or use as a sounding board. I would absolutely recommend working with Viktor to anyone looking for practical, results-driven guidance.",
  },
  {
    name: "Hannes Widetag",
    link: "https://x.com/_carlhannes/status/1830957145409442110",
    title: "Founder @ AsekioAI",
    short:
      "Just had an amazing Clarity call with Viktor. In the beginning I wasn't sure what I was asking about, but the output was a clear path forward 🚀.Sometimes you don't actually need a fully formed question, just the idea that you need help, I'm glad I made something of it",
    quote:
      "Just had an amazing Clarity call with Viktor. In the beginning I wasn't sure what I was asking about, but the output was a clear path forward 🚀.Sometimes you don't actually need a fully formed question, just the idea that you need help, I'm glad I made something of it",
  },
  {
    name: "Charana Amarasekara",
    link: "https://www.linkedin.com/in/charanaamarasekara/",
    title: "Lead Developer at Baby Journey | AI Innovator",
    short:
      "Viktor has a gift for bringing out the best in his team. Despite working remotely with developers overseas, he quickly grasped everyone's strengths and assigned tasks accordingly. Under his direction, we delivered features to market at record speed.",
    quote:
      "Viktor has a gift for bringing out the best in teams. Despite working remotely with developers overseas, he quickly grasped everyone's strengths and assigned tasks accordingly. Under his direction, we delivered features to market at record speed.\nBeyond his technical and management expertise, Viktor genuinely cares about the wellbeing of each team member. He has coached and motivated me through challenges, while celebrating accomplishments.\nI'm thankful for the chance to learn from this talented, compassionate leader. Viktor has made an immense impact on my career. It's leaders like him that make a company great.",
  },
];

/** The landing page shows only the first three, all from founders. */
export const homeTestimonials = founderCoachingTestimonials.slice(0, 3);
