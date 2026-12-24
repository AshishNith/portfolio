export interface Milestone {
  year: number;
  /** Name of the sand shape that stands behind this step. */
  sand: string;
  title: string;
  text: string;
}

export const journey: Milestone[] = [
  {
    year: 2020,
    sand: "hours",
    title: "It started with a spreadsheet.",
    text: "Local shops were typing website leads into spreadsheets by hand. It took them four hours.",
  },
  {
    year: 2020,
    sand: "seconds",
    title: "So I wrote a script.",
    text: "My first Python automation did the same job in four seconds. I have been building for that gap ever since.",
  },
  {
    year: 2021,
    sand: "2021",
    title: "I went deep into AI.",
    text: "Predictive models, statistics, and how a machine makes sense of messy, unstructured information.",
  },
  {
    year: 2022,
    sand: "2022",
    title: "I learned to build for load.",
    text: "Full-stack backends that had to carry real volume. The lesson that stayed: people only trust a system that stays up.",
  },
  {
    year: 2023,
    sand: "2023",
    title: "Generative models arrived.",
    text: "I wired the early ones into CRMs, so leads were scored and followed up without anyone touching a keyboard.",
  },
  {
    year: 2024,
    sand: "2024",
    title: "The software learned to talk.",
    text: "Low-latency calling agents, and message routing that holds up when a whole day's enquiries land at once.",
  },
  {
    year: 2025,
    sand: "2025",
    title: "I founded GoRan AI.",
    text: "In Delhi, with one goal: put practical AI to work inside everyday businesses.",
  },
];
