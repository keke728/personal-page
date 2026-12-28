import type { ImageMetadata } from 'astro';
import behavior from '../assets/projects/behavior-change.webp';
import beyond from '../assets/projects/beyond-vision-eye.webp';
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
import { themeNames } from './theme-names';

export interface Project {
  name: string;       // short name, used as the heading
  title?: string;     // the rest of the full title
  authors?: string;
  venue?: string;
  award?: string;
  short: string;      // one sentence for the card, shortened from text
  text: string;       // from kekewu.me or lived-data.org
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
    short: 'Customizable data characters that can help people represent and reflect on how they feel.',
    text: 'A poster exploring how customizable data characters can help people represent and reflect on affective experiences.',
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
    short: 'How 15 visualization practitioners design with emotion, and the ethical questions they encounter.',
    text: 'Interviews with 15 visualization practitioners explore how designers work with emotion, the strategies they use, and the ethical questions they encounter.',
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
    short: 'A review of how immersive visualization could reshape the way people understand and live with personal data.',
    text: 'A scoping review mapping immersive personal visualisation and its potential to reshape how people access, understand, and live with personal data.',
    picture: immersive,
    dark: true,
    alt: 'Two overlapping circles, personal vis and immersive vis. Where they meet: immersive personal vis.',
    links: [['Paper', 'https://www.lived-data.org/assets/charting-the-immersive-self-vis-2026.pdf']],
  },
  reveals: {
    name: 'What Cognitive Accessibility Reveals about Data Visualization',
    authors: 'K. Wu, J.H. Feng, J. Lazar',
    venue: 'AccessViz 2026, Position Paper',
    short: 'Cognitive accessibility as a critical lens for reconsidering visualization theory and practice.',
    text: 'A paper that positions cognitive accessibility as a critical lens for reconsidering visualization theory and practice.',
    picture: reveals,
    dark: true,
    alt: 'Three linked circles: a tangled line for cognition, an eye for access, and people for audience.',
    links: [['Paper', 'https://arxiv.org/pdf/2608.17039']],
  },
  stories: {
    name: 'Our Stories, Our Data',
    title: 'Co-designing Data Visualizations with People with Intellectual and Developmental Disabilities',
    authors: 'K. Wu, G. Quadri, Z. Wang, D. Osei-Tutu, E. Petersen, V. Koushik, D. A. Szafir',
    venue: 'ACM ASSETS 2024',
    short: '20 co-designers with IDD reimagine how visualizations could look and feel.',
    text: 'In this study, we invited 20 individuals with IDD as co-designers to reimagine how visualizations could look and feel. The findings point to a paradigm shift, emphasizing the potential of narrative, embodied, and affective approaches to data accessibility.',
    picture: stories,
    alt: 'Three people imagining their own data: a creative selfie, a daily schedule and a color challenge.',
    links: [['Paper', 'https://arxiv.org/pdf/2408.16072'], ['Talk', 'https://youtu.be/yV0PqEdqD1s']],
  },
  beyond: {
    name: 'Beyond Vision Impairments',
    title: 'Redefining the Scope of Accessible Data Representations',
    authors: 'B. Wimer, L. South, K. Wu, D. A. Szafir, M. Borkin, R. Metoyer',
    venue: 'IEEE VIS 2024, Survey',
    short: 'A survey of 152 papers that looks beyond vision impairments to people with other disabilities.',
    text: 'A systematic review of 152 papers finds that roughly 78% center on vision impairments, and looks closely at the rest.',  // from the paper's abstract
    picture: beyond,
    alt: 'One very large circle with an eye, for the 119 of 152 papers about people who are blind or have low vision, beside ten small circles for all other groups, some with a wheelchair, an ear, or a person with a cane. The largest of those, motor and physical disabilities, has 12 papers.',  // Table I of the paper; each circle’s area matches its number of papers
    links: [['Paper', 'https://par.nsf.gov/servlets/purl/10630407']],
  },
  everywhere: {
    name: 'Data, Data, Everywhere',
    title: 'Uncovering Everyday Data Experiences for People with Intellectual and Developmental Disabilities',
    authors: 'K. Wu, M. Tran, E. Petersen, V. Koushik, D. A. Szafir',
    venue: 'ACM CHI 2023',
    short: 'Interviews with 15 people from the IDD community about data in their lives, and what they need from visualizations.',
    text: 'We interviewed 15 individuals from the IDD community to understand their experiences with data and their needs from visualizations. We reimagined the role of visualization not just as a tool for understanding data, but as a means of supporting self-advocacy, therapeutic expression, and autonomy.',
    picture: everywhere,
    alt: 'A clinician and a person talking about everyday data: photos and videos, a nutrition log and a list of values.',
    links: [['Paper', 'https://arxiv.org/pdf/2303.05655'], ['Talk', 'https://www.youtube.com/watch?v=MfSvmJSAj20']],
  },
  understanding: {
    name: 'Understanding Data Accessibility',
    title: 'for People with Intellectual and Developmental Disabilities',
    authors: 'K. Wu, E. Petersen, T. Ahmad, D. Burlinson, E.S. Tanis, D. A. Szafir',
    venue: 'ACM CHI 2021',
    award: 'Best Paper Award',
    short: 'Four preliminary guidelines for more cognitively accessible visualizations.',
    text: 'We conducted a web-based mixed-methods study examining three visualization design variables in the context of financial self-advocacy, and proposed four preliminary guidelines for more cognitively accessible visualizations.',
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
    short: 'Why visualizations should support personal storytelling and self-expression.',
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
    short: 'Steps toward turning visualization into a tool for people with varying cognitive abilities.',
    text: 'An invited article that lays out steps towards turning data visualization into a universal cognitive tool for people with varying cognitive abilities.',
    picture: universal,
    alt: 'Two charts of the same data: a simple treemap, marked accessible, and a dense grid of dots.',
    links: [['Paper', 'https://www.sigaccess.org/newsletter/2021-10/keke_october.html']],
  },
  communicative: {
    name: 'Designing Communicative Visualization for People with Intellectual Developmental Disabilities',
    authors: 'K. Wu, E.S. Tanis, D. A. Szafir',
    venue: 'VisComm 2019, Position Paper',
    short: 'How chart design choices may help people with IDD communicate with data.',
    text: 'A position paper on three elements of visualization design that may improve how people with IDD communicate with data.',
    picture: communicative,
    alt: 'Four charts with pictures in them: dollar signs along a line, a ring of dots around people, bars with a banknote, and a row of human figures.',
    links: [['Paper', 'https://osf.io/preprints/osf/zbjhr_v1']],
  },
  hap: {
    name: 'Hap App',
    title: 'A Mobile Design for Depression',
    authors: 'K. Wu, P. Herzfeld',
    venue: 'Computing and Mental Health at CHI 2017, Poster',
    short: 'A panda companion for people with depression, with mood tracking and calming activities.',
    text: 'Through a mobile app featuring a virtual panda companion, users can track moods, engage in lighthearted interactions, and access calming activities like music, jokes, and games.',
    picture: hap,
    alt: 'Three phone screens with a panda that asks how you are feeling, a mood calendar and a choice of activities.',
    links: [],
  },
  ivy: {
    name: 'Happy Ivy',
    title: 'A Visual Self-Tracking App for Bipolar Disorder',
    short: 'A self-tracking app for bipolar disorder, where a plant grows as tasks are completed.',
    text: 'Framed through a gentle plant-growing metaphor, the app uses visual feedback to encourage task completion and promote stability in everyday life.',
    picture: ivy,
    alt: 'Three phone screens in soft watercolor, where a plant grows as tasks are completed.',
    links: [],
  },
  behavior: {
    name: 'Evaluating Behavior Change Interventions',
    title: 'for Responsible Data Science',
    authors: 'Z. Dong, K. Wu, L. Battle, E. Wall',
    venue: 'ACM CHI 2026',
    short: 'How motivational stories and a fairness toolkit support responsible practices among data scientists.',
    text: 'A study with 12 data scientists evaluates how motivational stories and a fairness toolkit support responsible practices and fairer machine learning models.',
    picture: behavior,
    alt: 'A motivational story and a fairness toolkit, each with an arrow to a hand holding a shield: responsible behavior.',
    links: [['Paper', 'https://dl.acm.org/doi/full/10.1145/3772318.3791566']],
  },
  color: {
    name: 'Color Crafting',
    title: 'Automating the Construction of Designer Quality Color Ramps',
    authors: 'S. Smart, K. Wu, D. A. Szafir',
    venue: 'IEEE VIS 2019',
    short: 'A model that learns from 222 expert-crafted color ramps to build new ones from a single color.',
    text: 'By analyzing a dataset of 222 expert-crafted color ramps, we trained a machine learning model to capture common patterns and design strategies. The system generates high-quality sequential and diverging color scales from a single seed color.',
    picture: color,
    alt: 'Four maps of the United States in green, red, blue and yellow, each above the color ramp it uses.',
    links: [['Paper', 'https://arxiv.org/pdf/1908.00629']],
  },
  field: {
    name: 'Designing for Mobile and Immersive Visual Analytics in the Field',
    authors: 'M. Whitlock, K. Wu, D. A. Szafir',
    venue: 'IEEE VIS 2019',
    short: 'An open-source prototype that brings mobile and immersive tools to people working with data in the field.',
    text: 'Through expert interviews and a design probe combining mobile, cloud, and immersive technologies, we identified key challenges and design opportunities for situated data analysis. The result is FieldView, an open-source prototype that transforms how field workers collect, interpret, and act on data in real-world contexts.',
    picture: field,
    alt: 'A tablet, a phone and a headset sharing the same data through the cloud.',
    links: [['Paper', 'https://arxiv.org/pdf/1908.00680']],
  },
} satisfies Record<string, Project>;

export interface Theme {
  slug: string;       // the same address as on kekewu.me
  name: string;
  intro: string;      // a sentence from the Research page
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
    slug: 'extended-reality',
    name: themeNames['extended-reality'],
    intro: 'Our work explores how immersive visualization can enrich personal and collective engagement with data, whether in the field, in everyday life, or in deeply reflective contexts.',
    projects: [projects.immersive, projects.field],
  },
  {
    slug: 'health',
    name: themeNames.health,
    intro: 'Our work explores expressive and playful ways to engage with data, from characters and companions that help people reflect on their feelings to how designers bring emotion into visualization.',
    projects: [projects.characters, projects.feel, projects.ivy, projects.hap],
  },
  {
    slug: 'artificial-intelligence',
    name: themeNames['artificial-intelligence'],
    intro: 'Through human-centered visual design, we aim to advance more inclusive, responsible, and value-driven uses of AI.',
    projects: [projects.behavior, projects.color],
  },
];
