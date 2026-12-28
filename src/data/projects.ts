import type { ImageMetadata } from 'astro';
import behavior from '../assets/projects/behavior-change.webp';
import characters from '../assets/projects/data-characters.webp';
import color from '../assets/research/artificial-intelligence.webp';
import everywhere from '../assets/projects/data-everywhere.webp';
import feel from '../assets/projects/made-to-feel.webp';
import field from '../assets/projects/fieldview.webp';
import hap from '../assets/projects/hap-app.webp';
import immersive from '../assets/projects/immersive-self.webp';
import ivy from '../assets/projects/happy-ivy.webp';
import reveals from '../assets/projects/reveals.webp';
import stories from '../assets/projects/our-stories.webp';
import understanding from '../assets/projects/understanding.webp';

export interface Project {
  name: string;       // short name, used as the heading
  title?: string;     // the rest of the full title
  authors?: string;
  venue?: string;
  award?: string;
  text: string;       // from kekewu.me or lived-data.org
  picture: ImageMetadata;
  alt: string;
  links: [label: string, href: string][];
  dark?: boolean;     // the picture has a black background
}

// Titles, authors, venues and awards follow the CV.
export const projects = {
  characters: {
    name: 'Bringing Data to Life',
    title: 'Designing Data Characters for the Emotional Self',
    authors: 'D. Abarcar-Calugay, I. Amador, K. Wu',
    venue: 'IEEE VIS 2026, Poster',
    text: 'A poster exploring how customizable data characters can help people represent and reflect on affective experiences.',
    picture: characters,
    alt: 'A journal app that thanks someone for sharing their day, with a cheerful data character raising its arms beside the results.',
    links: [['Paper', 'https://arxiv.org/pdf/2608.28780']],
  },
  feel: {
    name: 'Made to Feel',
    title: 'How Designers Bring Emotions into Affective Visualization',
    authors: 'Y. Bai, Z. Wang, K. Wu, F. Yang',
    venue: 'IEEE VIS 2026',
    award: 'Best Short Paper Award',
    text: 'Interviews with 15 visualization practitioners explore how designers work with emotion, the strategies they use, and the ethical questions they encounter.',
    picture: feel,
    alt: 'A person looking sadly at a chart of red bars that hang down like drips.',
    links: [['Paper', 'https://arxiv.org/pdf/2607.01593']],
  },
  immersive: {
    name: 'Charting the Immersive Self',
    title: 'A Scoping Review of Immersive Personal Visualisation',
    authors: 'T. Davidson, Z. Dai, Y. Yang, E. Wall, K. Wu',
    venue: 'IEEE VIS 2026',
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
    text: 'In this study, we invited 20 individuals with IDD as co-designers to reimagine how visualizations could look and feel. The findings point to a paradigm shift, emphasizing the potential of narrative, embodied, and affective approaches to data accessibility.',
    picture: stories,
    alt: 'Three people imagining their own data: a creative selfie, a daily schedule and a color challenge.',
    links: [['Paper', 'https://arxiv.org/pdf/2408.16072'], ['Talk', 'https://youtu.be/yV0PqEdqD1s']],
  },
  everywhere: {
    name: 'Data, Data, Everywhere',
    title: 'Uncovering Everyday Data Experiences for People with Intellectual and Developmental Disabilities',
    authors: 'K. Wu, M. Tran, E. Petersen, V. Koushik, D. A. Szafir',
    venue: 'ACM CHI 2023',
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
    text: 'We conducted a web-based mixed-methods study examining three visualization design variables in the context of financial self-advocacy, and proposed four preliminary guidelines for more cognitively accessible visualizations.',
    picture: understanding,
    alt: 'Two of the four guidelines: avoid pie charts, and use familiar metaphors.',
    links: [
      ['Paper', 'https://dl.acm.org/doi/pdf/10.1145/3411764.3445743'],
      ['Talk', 'https://www.youtube.com/watch?v=LZncJYXRY8U'],
      ['Project page', 'https://keke728.github.io/project-page-idd/'],
    ],
  },
  hap: {
    name: 'Hap App',
    title: 'A Mobile Design for Depression',
    authors: 'K. Wu, P. Herzfeld',
    venue: 'Computing and Mental Health at CHI 2017, Poster',
    text: 'Through a mobile app featuring a virtual panda companion, users can track moods, engage in lighthearted interactions, and access calming activities like music, jokes, and games.',
    picture: hap,
    alt: 'Three phone screens with a panda that asks how you are feeling, a mood calendar and a choice of activities.',
    links: [],
  },
  ivy: {
    name: 'Happy Ivy',
    title: 'A Visual Self-Tracking App for Bipolar Disorder',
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
    text: 'By analyzing a dataset of 222 expert-crafted color ramps, we trained a machine learning model to capture common patterns and design strategies. The system generates high-quality sequential and diverging color scales from a single seed color.',
    picture: color,
    alt: 'Four maps of the United States in green, red, blue and yellow, each above the color ramp it uses.',
    links: [['Paper', 'https://arxiv.org/pdf/1908.00629']],
  },
  field: {
    name: 'Designing for Mobile and Immersive Visual Analytics in the Field',
    authors: 'M. Whitlock, K. Wu, D. A. Szafir',
    venue: 'IEEE VIS 2019',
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
  answer: string;     // how the theme answers the question the four share. Written by Claude, for Keke to edit.
  projects: Project[]; // current work first
  also?: { title: string; venue: string; href: string };
}

export const themes: Theme[] = [
  {
    slug: 'accessibility',
    name: 'Visualization x Data Accessibility',
    intro: 'We work with individuals with intellectual and developmental disabilities—such as Down syndrome, autism, and cerebral palsy—to design more inclusive visualizations.',
    answer: 'Here, it begins with the many ways people think.',
    projects: [projects.reveals, projects.stories, projects.everywhere, projects.understanding],
    also: {
      title: 'Beyond Vision Impairments: Redefining the Scope of Accessible Data Representations',
      venue: 'IEEE VIS 2024',
      href: 'https://ieeexplore.ieee.org/document/10411059',
    },
  },
  {
    slug: 'extended-reality',
    name: 'Visualization x Extended Reality',
    intro: 'Our work explores how XR can enrich personal and collective engagement with data, whether in the field, in everyday life, or in deeply reflective contexts.',
    answer: 'Here, it begins with the places people live and work in.',
    projects: [projects.immersive, projects.field],
  },
  {
    slug: 'health',
    name: 'Visualization x Mental Health',
    intro: 'Our work explores how visualization might foster self-understanding, metacognition, and emotional reflection, especially in the context of mental health.',
    answer: 'Here, it begins with what people feel.',
    projects: [projects.characters, projects.feel, projects.ivy, projects.hap],
  },
  {
    slug: 'artificial-intelligence',
    name: 'Visualization x Artificial Intelligence',
    intro: 'Through human-centered visual design, we aim to advance more inclusive, responsible, and value-driven uses of AI.',
    answer: 'Here, it begins with keeping people at the center of what machines learn.',
    projects: [projects.behavior, projects.color],
  },
];
