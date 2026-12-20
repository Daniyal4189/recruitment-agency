const markets = [
  [
    "saudi-arabia",
    "Saudi Arabia",
    "Tell us the work location and job categories for your Saudi Arabia project.",
  ],
  [
    "uae",
    "UAE",
    "Outline your staffing needs and deployment schedule for the UAE.",
  ],
  [
    "qatar",
    "Qatar",
    "Discuss the trades and experience needed for your workplace in Qatar.",
  ],
  [
    "gulf",
    "the Gulf",
    "Identify the destination and skills required for your Gulf workforce.",
  ],
  [
    "europe",
    "Europe",
    "Share the destination country and qualifications for roles in Europe.",
  ],
];
const trades = [
  [
    "construction-workers",
    "Construction workers",
    "Specify site duties, equipment and trade experience.",
  ],
  [
    "drivers",
    "Drivers",
    "Describe vehicle types, licence requirements and driving duties.",
  ],
  [
    "healthcare-staff",
    "Healthcare staff",
    "List clinical roles, qualifications and registration requirements.",
  ],
  [
    "hospitality-staff",
    "Hospitality staff",
    "Define kitchen, hotel and guest service responsibilities.",
  ],
  [
    "skilled-technicians",
    "Skilled technicians",
    "Identify the machinery, tools and technical skills involved.",
  ],
];
export const guides = [...markets, ...trades].map(([slug, name, intro], i) => {
  const market = i < markets.length;
  return {
    slug,
    title: market ? "Recruitment for " + name : name,
    intro,
    blocks: [
      [
        "Define the role",
        market
          ? "For recruitment in " +
            name +
            ", include job descriptions, work locations and reporting arrangements."
          : "For " +
            name.toLowerCase() +
            ", describe daily duties and the work environment.",
      ],
      [
        "Candidate screening",
        market
          ? "Specify the experience and qualifications to use when reviewing applications."
          : "Distinguish essential skills from those that can be developed through training.",
      ],
      [
        "Interviews and trade tests",
        "Share your interview criteria and any practical assessment or medical requirements.",
      ],
      [
        "Deployment planning",
        "Confirm the destination, expected start date and documentation requirements before arranging travel.",
      ],
    ],
  };
});
