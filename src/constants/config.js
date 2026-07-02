// Central configuration file.
// Update personal details, contact information, and social links here —
// nothing below is hardcoded inside individual components.

export const PROFILE = {
  name: "Rakesh Rajarao Epili",
  role: "Electronics & Computer Science Undergraduate",
  institute: "Vidyalankar Institute of Technology",
  tagline:
    "Building technology with curiosity, leading with purpose, and growing through continuous learning.",
  typingRoles: [
    "Engineer.",
    "Developer.",
    "Leader.",
    "Problem Solver.",
    "Data Analytics Enthusiast.",
    "Remote Sensing Explorer.",
    "Future GATE Aspirant.",
  ],
};

export const CONTACT = {
  email: "epilirakesh822007@gmail.com",
  phone: "+91 7506556853",
  location: "Dombivli, Thane, Maharashtra",
  linkedin: "https://www.linkedin.com/in/rakesh-epili-509041320/",
  instagram: "https://www.instagram.com/rakesh.err827/",
  outlook: "rakesh.rajarao@vit.edu.in",
};

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "education", label: "Education" },
  { id: "leadership", label: "Leadership" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "beyond", label: "Beyond Engineering" },
  { id: "contact", label: "Contact" },
];

export const FOOTER = {
  copyright: `© ${new Date().getFullYear()} ${PROFILE.name}`,
  credit: "Designed & Developed with care using React & Tailwind CSS",
};
