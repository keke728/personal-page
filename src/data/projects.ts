import type { ImageMetadata } from 'astro';
import behavior from '../assets/projects/behavior-change.webp';
import beyond from '../assets/projects/beyond-vision-bars-navy.webp';
import characters from '../assets/projects/data-characters-faces.webp';
import communicative from '../assets/projects/communicative.webp';
import color from '../assets/research/artificial-intelligence.webp';
import empowering from '../assets/projects/empowering.webp';
import everywhere from '../assets/projects/data-everywhere.webp';
import feel from '../assets/projects/made-to-feel.webp';
import field from '../assets/projects/fieldview.webp';
import hap from '../assets/projects/hap-app.webp';
import immersive from '../assets/projects/immersive-self.webp';
import ivy from '../assets/projects/happy-ivy.webp';
import reveals from '../assets/projects/reveals.webp';
import stories from '../assets/projects/our-stories.webp';
import universal from '../assets/projects/universal-tool.webp';
import understanding from '../assets/projects/understanding.webp';
import { themeNames, type ThemeSlug } from './theme-names';

export interface Project {
  name: string;       // the start of the full title
  title?: string;     // the rest of the full title
  authors?: string;
  venue?: string;
  award?: string;
  text: string;      // two or three sentences for the card, checked against the paper
  picture: ImageMetadata;
  alt: string;
  links: [label: string, href: string][];
  dark?: boolean;     // the picture has a black background
  zoom?: string;      // a closer view of the picture inside its frame
}

// Titles, authors, venues and awards follow the CV.
export const projects = {
  characters: {
    name: 'Bringing Data to Life',
    title: 'Designing Data Characters for the Emotional Self',
    authors: 'D. Abarcar-Calugay, I. Amador, K. Wu',
    venue: 'IEEE VIS 2026, Poster',
    text: 'Journaling can help people reflect on their emotions, but visualizations of journals often miss the nuance. Data characters offer an alternative: a face and body that people can customize to show how they feel.',
    picture: characters,
    dark: true,
    zoom: 'translate(2.4%, 0) scale(1.13)',
    alt: 'Two gray data characters on pale blue: a worried face up close, and a smiling figure raising one fist.',
    links: [['Paper', 'https://arxiv.org/pdf/2608.28780']],
  },
  feel: {
    name: 'Made to Feel',
    title: 'How Designers Bring Emotions into Affective Visualization',
    authors: 'Y. Bai, Z. Wang, K. Wu, F. Yang',
    venue: 'IEEE VIS 2026',
    award: 'Best Short Paper Award',
    text: 'How do designers work with emotion? Interviews with 15 visualization practitioners reveal strategies such as individual stories, metaphor, and multisensory design, along with ethical questions about when emotion is appropriate and when it becomes manipulation.',
    picture: feel,
    zoom: 'translate(-.9%, -3.8%) scale(1.24)',
    alt: 'A person looking sadly at a chart of red bars that hang down like drips.',
    links: [['Paper', 'https://arxiv.org/pdf/2607.01593']],
  },
  immersive: {
    name: 'Charting the Immersive Self',
    title: 'A Scoping Review of Immersive Personal Visualisation',
    authors: 'T. Davidson, Z. Dai, Y. Yang, E. Wall, K. Wu',
    venue: 'IEEE VIS 2026',
    text: 'Most personal visualizations live on screens, which can be hard to fit into real-world experiences. We review 21 studies to see how immersive technologies could change the way people access, understand, and live with their data.',
    picture: immersive,
    dark: true,
    alt: 'Two overlapping circles, personal vis and immersive vis. Where they meet: immersive personal vis.',
    links: [['Paper', 'https://www.lived-data.org/assets/charting-the-immersive-self-vis-2026.pdf']],
  },
  reveals: {
    name: 'What Cognitive Accessibility Reveals about Data Visualization',
    authors: 'K. Wu, J. H. Feng, J. Lazar',
    venue: 'AccessViz 2026, Position Paper',
    text: 'Research with people with intellectual and developmental disabilities (IDD) challenges what visualization takes for granted about cognition, access, and audiences. We see cognitive diversity not as an edge case, but as a source of insight for visualization theory and practice.',
    picture: reveals,
    dark: true,
    alt: 'Three linked circles: a tangled line for cognition, an eye for access, and people for audience.',
    links: [['Paper', 'https://arxiv.org/pdf/2608.17039']],
  },
  stories: {
    name: 'Our Stories, Our Data',
    title: 'Co-designing Visualizations with People with Intellectual and Developmental Disabilities',
    authors: 'K. Wu, G. Quadri, Z. Wang, D. Osei-Tutu, E. Petersen, V. Koushik, D. A. Szafir',
    venue: 'ACM ASSETS 2024',
    text: 'How do people with IDD represent data? We invited 20 adults with IDD as co-designers to reimagine how visualizations could look and feel. Their work points to narrative, embodied, and affective approaches to data accessibility.',
    picture: stories,
    alt: 'Three people imagining their own data: a creative selfie, a daily schedule and a color challenge.',
    links: [['Paper', 'https://arxiv.org/pdf/2408.16072'], ['Talk', 'https://youtu.be/yV0PqEdqD1s']],
  },
  beyond: {
    name: 'Beyond Vision Impairments',
    title: 'Redefining the Scope of Accessible Data Representations',
    authors: 'B. Wimer, L. South, K. Wu, D. A. Szafir, M. Borkin, R. Metoyer',
    venue: 'IEEE VIS 2024, Survey',
    text: 'Of 152 papers on accessible data representations, 78% focus on people who are blind or have low vision. We look closely at the rest and suggest ways to design for a wider range of people with disabilities.',
    picture: beyond,
    alt: 'A bar chart of the five groups studied most in 152 papers. Vision has 119 papers, far ahead of motor and physical disabilities with 12, older adults with 6, and hearing and general disability with 5 each.',  // Table I of the paper; a paper can count in several groups
    links: [['Paper', 'https://par.nsf.gov/servlets/purl/10630407']],
  },
  everywhere: {
    name: 'Data, Data, Everywhere',
    title: 'Uncovering Everyday Data Experiences for People with Intellectual and Developmental Disabilities',
    authors: 'K. Wu, M. Tran, E. Petersen, V. Koushik, D. A. Szafir',
    venue: 'ACM CHI 2023',
    text: 'Data plays a vital role in everyday life, but how do people with IDD engage with it? Through interviews with 15 people with IDD, we reimagine visualization not just as a tool for understanding data, but as a means of supporting self-advocacy, therapeutic expression, and autonomy.',
    picture: everywhere,
    alt: 'A clinician and a person talking about everyday data: photos and videos, a nutrition log and a list of values.',
    links: [['Paper', 'https://arxiv.org/pdf/2303.05655'], ['Talk', 'https://www.youtube.com/watch?v=MfSvmJSAj20']],
  },
  understanding: {
    name: 'Understanding Data Accessibility',
    title: 'for People with Intellectual and Developmental Disabilities',
    authors: 'K. Wu, E. Petersen, T. Ahmad, D. Burlinson, E. S. Tanis, D. A. Szafir',
    venue: 'ACM CHI 2021',
    award: 'Best Paper Award',
    text: 'Conventional visualizations often assume standardized cognitive abilities. We studied how people with and without IDD read charts in the context of financial self-advocacy, and proposed four preliminary guidelines, such as avoiding pie charts and using familiar metaphors.',
    picture: understanding,
    alt: 'Two of the four guidelines: avoid pie charts, and use familiar metaphors.',
    links: [
      ['Paper', 'https://dl.acm.org/doi/pdf/10.1145/3411764.3445743'],
      ['Talk', 'https://www.youtube.com/watch?v=LZncJYXRY8U'],
      ['Project page', 'https://keke728.github.io/project-page-idd/'],
    ],
  },
  empowering: {
    name: 'Empowering People with Intellectual and Developmental Disabilities through Cognitively Accessible Visualizations',
    authors: 'K. Wu, D. A. Szafir',
    venue: 'Vis4Good 2023, Position Paper',
    text: 'A position paper on designing visualizations with people with IDD that support personal storytelling and balance novelty with familiarity.',
    picture: empowering,
    alt: 'The letters VIS with light bulbs and a brain, between the words empathetic, therapeutic, multi-sensory and culturally relevant.',
    links: [['Paper', 'https://arxiv.org/pdf/2309.12194']],
  },
  universal: {
    name: 'Towards A Universal Cognitive Tool',
    title: 'Designing Accessible Visualization for People with Intellectual and Developmental Disabilities',
    authors: 'K. Wu',
    venue: 'SIGACCESS 2021, Invited Article',
    text: 'An invited article that lays out steps towards turning data visualization into a universal cognitive tool for people with varying cognitive abilities.',
    picture: universal,
    alt: 'Two charts of the same data: a simple treemap, marked accessible, and a dense grid of dots.',
    links: [['Paper', 'https://www.sigaccess.org/newsletter/2021-10/keke_october.html']],
  },
  communicative: {
    name: 'Designing Communicative Visualization for People with Intellectual Developmental Disabilities',
    authors: 'K. Wu, E. S. Tanis, D. A. Szafir',
    venue: 'VisComm 2019, Position Paper',
    text: 'A position paper on three elements of visualization design that may improve how people with IDD communicate with data.',
    picture: communicative,
    alt: 'Four charts with pictures in them: dollar signs along a line, a ring of dots around people, bars with a banknote, and a row of human figures.',
    links: [['Paper', 'https://osf.io/preprints/osf/zbjhr_v1']],
  },
  hap: {
    name: 'Hap App',
    title: 'A Visual Companion App for Depression',
    authors: 'K. Wu, P. Herzfeld',
    venue: 'Computing and Mental Health at CHI 2017, Poster',
    text: 'This project explores how animated, interactive guides can support emotional self-regulation for people with depression. With a virtual panda companion, users can track their moods and turn to calming activities like music, jokes, and games.',
    picture: hap,
    alt: 'Three phone screens with a panda that asks how you are feeling, a mood calendar and a choice of activities.',
    links: [],
  },
  ivy: {
    name: 'Happy Ivy',
    title: 'A Visual Self-Tracking App for Bipolar Disorder',
    authors: 'K. Wu',
    text: 'Happy Ivy is a mobile app designed to support daily rhythm and routine for people living with bipolar disorder and beyond. As users complete scheduled tasks, their plant grows, offering a calming, low-pressure way to visualize progress.',
    picture: ivy,
    alt: 'Three phone screens in soft watercolor, where a plant grows as tasks are completed.',
    links: [],
  },
  behavior: {
    name: 'Evaluating Behavior Change Interventions',
    title: 'for Responsible Data Science',
    authors: 'Z. Dong, K. Wu, L. Battle, E. Wall',
    venue: 'ACM CHI 2026',
    text: 'How can we encourage data scientists to work more responsibly? In a study with 12 data scientists, a short story about bias and a fairness toolkit each led to more responsible practices, and the toolkit also led to fairer models.',
    picture: behavior,
    alt: 'A motivational story and a fairness toolkit, each with an arrow to a hand holding a shield: responsible behavior.',
    links: [['Paper', 'https://dl.acm.org/doi/full/10.1145/3772318.3791566']],
  },
  color: {
    name: 'Color Crafting',
    title: 'Automating the Construction of Designer Quality Color Ramps',
    authors: 'S. Smart, K. Wu, D. A. Szafir',
    venue: 'IEEE VIS 2019',
    text: 'By modeling patterns in 222 expert-crafted color ramps, our system generates new ramps from a single seed color. In an evaluation with 31 designers, they performed comparably to ramps made by designers.',
    picture: color,
    alt: 'Four maps of the United States in green, red, blue and yellow, each above the color ramp it uses.',
    links: [['Paper', 'https://arxiv.org/pdf/1908.00629']],
  },
  field: {
    name: 'Designing for Mobile and Immersive Visual Analytics in the Field',
    authors: 'M. Whitlock, K. Wu, D. A. Szafir',
    venue: 'IEEE VIS 2019',
    text: 'How can visual analytics better support fieldwork in areas like environmental science and public safety? Building on expert interviews, we designed FieldView, an open-source prototype that combines mobile, cloud, and immersive technologies to help people collect and interpret data on site.',
    picture: field,
    alt: 'A tablet, a phone and a headset sharing the same data through the cloud.',
    links: [['Paper', 'https://arxiv.org/pdf/1908.00680']],
  },
} satisfies Record<string, Project>;

export interface Theme {
  slug: ThemeSlug;    // the page's address
  name: string;
  intro: string;      // not on the page, only the summary for search engines and link previews
  projects: Project[]; // current work first
}

export const themes: Theme[] = [
  {
    slug: 'accessibility',
    name: themeNames.accessibility,
    intro: 'From testing charts, to listening to people’s everyday experiences with data, to designing together: each project here changed how we think about visualization.',
    projects: [projects.reveals, projects.stories, projects.beyond, projects.everywhere, projects.understanding],
  },
  {
    slug: 'xr',
    name: themeNames.xr,
    intro: 'Our work explores how immersive visualization can enrich personal and collective engagement with data, whether in the field, in everyday life, or in deeply reflective contexts.',
    projects: [projects.immersive, projects.field],
  },
  {
    slug: 'affect',
    name: themeNames.affect,
    intro: 'Our work explores expressive and playful ways to engage with data, from characters and companions designed to help people reflect on their feelings to how designers bring emotion into visualization.',
    projects: [projects.characters, projects.feel, projects.ivy, projects.hap],
  },
  {
    slug: 'ai',
    name: themeNames.ai,
    intro: 'Our work looks at AI from two sides: how it can learn from designers to support creative work, and how the people who build it can do so more responsibly.',
    projects: [projects.behavior, projects.color],
  },
];
