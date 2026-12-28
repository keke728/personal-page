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
  link?: string;      // one line on how it connects to the vision. Written by Claude, for Keke to edit.
  text: string;       // from kekewu.me or lived-data.org
  picture: ImageMetadata;
  alt: string;
  links: [label: string, href: string][];
  dark?: boolean;     // the picture has a black background
}

// The full descriptions from kekewu.me, where they are longer than the short text below.
export const descriptions: Record<string, string[]> = {
  'Data, Data, Everywhere': [
    'Data plays a vital role in everyday life, but how do people with IDD engage with it? In this study, we interviewed 15 individuals from the IDD community to understand their experiences with data and their needs from visualizations. The result is a critical near-term research agenda for cognitively accessible visualization design. We reimagined the role of visualization not just as a tool for understanding data, but as a means of supporting self-advocacy, therapeutic expression, and autonomy.',
  ],
  'Understanding Data Accessibility': [
    'Conventional visualizations often assume users have standardized cognitive abilities, such as abstract thinking, spatial reasoning, and information synthesis. These abilities, however, often operate differently for individuals with intellectual and developmental disabilities (IDD), including those with Down syndrome, autism, and cerebral palsy. As a result, this population has been largely excluded from data-driven conversations.',
    'We conducted a web-based mixed-methods study examining three visualization design variables in the context of financial self-advocacy, and proposed four preliminary guidelines for more cognitively accessible visualizations. Our findings suggest that conventional designs can introduce inherent cognitive barriers, highlighting the need for more inclusive design practices.',
  ],
  'Hap App': [
    'This project explores how animated, interactive guides can support emotional self-regulation and therapeutic experiences for people with depression. Through a mobile app featuring a virtual panda companion, users can track moods, engage in lighthearted interactions, and access calming activities like music, jokes, and games. Playful elements, such as emotion-linked selfie filters, offer a creative and approachable way to reflect on emotions and lift mood through everyday moments of joy.',
  ],
  'Happy Ivy': [
    'Happy Ivy is a mobile app designed to support daily rhythm and routine for people living with bipolar disorder and beyond. Framed through a gentle plant-growing metaphor, the app uses visual feedback to encourage task completion and promote stability in everyday life. As users complete scheduled tasks, their plant grows, offering a calming, low-pressure way to visualize progress and support self-regulation.',
  ],
  'Color Crafting': [
    'This project applies AI to automate color design in data visualization, enabling non-experts to create perceptually effective and aesthetically pleasant color ramps with ease. By analyzing a dataset of 222 expert-crafted color ramps, we trained a machine learning model to capture common patterns and design strategies. The system generates high-quality sequential and diverging color scales from a single seed color, reflecting principles of clarity, visual balance, and designer intuition. Crowdsourced evaluations show that the AI-generated ramps perform comparably to expert-designed ones, expanding access to thoughtful color design and supporting more expressive, accessible data visualizations.',
  ],
  'Designing for Mobile and Immersive Visual Analytics in the Field': [
    'This project explores how visual analytics can better support fieldwork in domains like environmental science and public safety. Through expert interviews and a design probe combining mobile, cloud, and immersive technologies, we identified key challenges and design opportunities for situated data analysis. The result is FieldView, an open-source prototype that transforms how field workers collect, interpret, and act on data in real-world contexts.',
  ],
};

// Titles, authors, venues and awards follow the CV.
export const projects = {
  characters: {
    name: 'Bringing Data to Life',
    title: 'Designing Data Characters for the Emotional Self',
    authors: 'D. Abarcar-Calugay, I. Amador, K. Wu',
    venue: 'IEEE VIS 2026, Poster',
    link: 'Gives the feelings in a journal a human form.',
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
    link: 'Asks how emotion finds its way into a visualization in the first place.',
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
    link: 'Follows personal data off the screen and into the space around us.',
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
    link: 'Takes what people with IDD taught us and turns it toward visualization as a whole.',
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
    link: 'The turning point. When people made data their own, it became stories, objects and feelings.',
    text: 'How do individuals with IDD represent data? What can we learn to design cognitively accessible visualizations? In this study, we invited 20 individuals with IDD as co-designers to reimagine how visualizations could look and feel. The findings point to a paradigm shift, emphasizing the potential of narrative, embodied, and affective approaches to data accessibility.',
    picture: stories,
    alt: 'Three people imagining their own data: a creative selfie, a daily schedule and a color challenge.',
    links: [['Paper', 'https://arxiv.org/pdf/2408.16072'], ['Talk', 'https://youtu.be/yV0PqEdqD1s']],
  },
  everywhere: {
    name: 'Data, Data, Everywhere',
    title: 'Uncovering Everyday Data Experiences for People with Intellectual and Developmental Disabilities',
    authors: 'K. Wu, M. Tran, E. Petersen, V. Koushik, D. A. Szafir',
    venue: 'ACM CHI 2023',
    link: 'Found that data already lives in people’s days, long before it becomes a chart.',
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
    link: 'The first question: who do our charts leave out?',
    text: 'We conducted a web-based mixed-methods study examining three visualization design variables in the context of financial self-advocacy, and proposed four preliminary guidelines for more cognitively accessible visualizations. Our findings suggest that conventional designs can introduce inherent cognitive barriers, highlighting the need for more inclusive design practices.',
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
    link: 'An early try at letting a character talk with you about how you feel.',
    text: 'Through a mobile app featuring a virtual panda companion, users can track moods, engage in lighthearted interactions, and access calming activities like music, jokes, and games.',
    picture: hap,
    alt: 'Three phone screens with a panda that asks how you are feeling, a mood calendar and a choice of activities.',
    links: [],
  },
  ivy: {
    name: 'Happy Ivy',
    title: 'A Visual Self-Tracking App for Bipolar Disorder',
    link: 'A day’s progress shown as a growing plant instead of a number.',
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
    link: 'Looks at what moves the people who build models to act with care.',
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
    link: 'Lets anyone start from one color and get a designer’s palette.',
    text: 'By analyzing a dataset of 222 expert-crafted color ramps, we trained a machine learning model to capture common patterns and design strategies. The system generates high-quality sequential and diverging color scales from a single seed color.',
    picture: color,
    alt: 'Four maps of the United States in green, red, blue and yellow, each above the color ramp it uses.',
    links: [['Paper', 'https://arxiv.org/pdf/1908.00629']],
  },
  field: {
    name: 'Designing for Mobile and Immersive Visual Analytics in the Field',
    authors: 'M. Whitlock, K. Wu, D. A. Szafir',
    venue: 'IEEE VIS 2019',
    link: 'Brings data back to the places where it is collected.',
    text: 'The result is FieldView, an open-source prototype that transforms how field workers collect, interpret, and act on data in real-world contexts.',
    picture: field,
    alt: 'A tablet, a phone and a headset sharing the same data through the cloud.',
    links: [['Paper', 'https://arxiv.org/pdf/1908.00680']],
  },
} satisfies Record<string, Project>;

export const collaborations = [
  { title: 'Evaluating Behavior Change Interventions for Responsible Data Science', authors: 'Z. Dong, K. Wu, L. Battle, E. Wall', venue: 'ACM CHI 2026', href: 'https://dl.acm.org/doi/full/10.1145/3772318.3791566' },
  { title: 'Beyond Vision Impairments: Redefining the Scope of Accessible Data Representations', authors: 'B. Wimer, L. South, K. Wu, D. A. Szafir, M. Borkin, R. Metoyer', venue: 'IEEE VIS 2024', href: 'https://ieeexplore.ieee.org/document/10411059' },
  { title: 'Color Crafting: Automating the Construction of Designer Quality Color Ramps', authors: 'S. Smart, K. Wu, D. A. Szafir', venue: 'IEEE VIS 2019', href: 'https://arxiv.org/pdf/1908.00629' },
  { title: 'Designing for Mobile and Immersive Visual Analytics in the Field', authors: 'M. Whitlock, K. Wu, D. A. Szafir', venue: 'IEEE VIS 2019', href: 'https://arxiv.org/pdf/1908.00680' },
];
