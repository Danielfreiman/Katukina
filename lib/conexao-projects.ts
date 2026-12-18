export const projectDirectory = "https://www.conexaoancestral.org/projects";

export const projectGroups = [
  {
    status: "ongoing",
    title: "Ongoing Projects",
    projects: [{
      slug: "centro-cultura-kuntanawa",
      href: `${projectDirectory}/kuntanawa-cultural-center`,
      title: "Kuntanawa Cultural Centre",
      description: "Conexão Ancestral is working with the Kuntanawa people on their cultural centre.",
    }],
  },
  {
    status: "completed",
    title: "Completed Projects",
    projects: [
      {
        slug: "agua-viva-katukina",
        href: `${projectDirectory}/katukina-clean-water`,
        title: "Clean Water for the Katukina People",
        description: "A solar-powered water system now serves Mese Kamanawa village.",
      },
      {
        slug: "mobilidade-vari-vino",
        href: `${projectDirectory}/vari-vino-mobility`,
        title: "Mobility and Sustainability in Vari Viño Village",
        description: "River transport helps Katukina families reach healthcare and carry their harvest to market.",
      },
    ],
  },
];
