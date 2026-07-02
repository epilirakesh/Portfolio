export const PROJECTS = [
  {
    id: "snow-cover-mapping",
    title: "Snow Cover Mapping using Dual Polarization Sentinel-1 SAR Data",
    type: "Individual Project",
    software: ["SNAP", "PolSARPro", "Sentinel-1 SAR"],
    overview:
      "Mapped seasonal snow cover extent using dual-polarization Sentinel-1 SAR imagery, exploring how microwave backscatter changes with snow presence and depth.",
    methodology:
      "Applied radiometric calibration and speckle filtering to raw SAR scenes, then derived polarimetric ratios sensitive to snow-covered terrain.",
    workflow:
      "Pre-processing in SNAP → polarimetric parameter extraction in PolSARPro → classification and thresholding → validation against reference imagery.",
    results:
      "Produced classified snow cover maps that tracked seasonal change across the study area with consistent backscatter separation between snow and bare terrain.",
    challenges:
      "Speckle noise and terrain-driven backscatter variation required careful filtering choices to avoid misclassification on slopes.",
    outcomes:
      "Built practical fluency in SAR pre-processing, polarimetric analysis, and interpreting microwave scattering behavior over natural surfaces.",
    cta: "View Detailed Case Study",
    pdfLink: "https://drive.google.com/drive/folders/1AuvLs9Q6vhF2YAsx9E1OEDVBin-i78Q_?usp=drive_link",
  },
  {
    id: "bloodlives",
    title: "Blood Lives – Blood Bank Management System",
    subtitle: "Full-Stack Blood Bank Management System",
    stack: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL"],
    description:
      "Developed a full-stack Blood Bank Management System to streamline donor registration, blood inventory management, and blood request processing. The system helps maintain accurate records, improves coordination between donors and blood banks, and enables efficient management of blood availability.",
    features: [
      "Secure user authentication and role-based access",
      "Donor registration and profile management",
      "Blood inventory tracking by blood group",
      "Blood request and approval workflow",
      "Search functionality for blood availability",
      "Responsive and user-friendly interface",
    ],
    highlights: [
      "Designed a relational database for efficient data management",
      "Implemented CRUD operations for donors, blood stock, and requests",
      "Focused on data consistency, usability, and responsive design",
    ],
    liveDemo: "https://drive.google.com/drive/folders/1ByB8v_DMPAMkCLIQxu7OttxPm7mBnGTY",
    Github: "https://github.com/epilirakesh/BloodLives",
  },
];
