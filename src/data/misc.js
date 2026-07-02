import sportsImage from "../assets/Lifeoutsidesyallbus/Sports.png";
import travelImage from "../assets/Lifeoutsidesyallbus/Travel.jpeg";
import photographyImage from "../assets/Lifeoutsidesyallbus/Photography.jpeg";
import publicSpeakingImage from "../assets/Lifeoutsidesyallbus/Public-speaking.jpeg";
import exploringNewPlacesImage from "../assets/Lifeoutsidesyallbus/Exploring new palces.jpeg";
import volunteeringImage from "../assets/Lifeoutsidesyallbus/Volunterring.jpeg";
import learningImage from "../assets/Lifeoutsidesyallbus/Learning.jpeg";

export const CERTIFICATIONS = [
  {
    title: "Credit Transfer Course",
    issuer: "IIT Bombay",
    subject: "Microwave Satellite Data Processing",
    instructor: "Prof. Gulab Singh",
    tags: ["SNAP", "SAR", "PolSAR", "Image Processing", "Microwave Remote Sensing"],
    link: "",
  },
  {
    title: "Soft Skills Certification",
    issuer: "TCS iON",
    subject: "Professional Soft Skills",
    tags: ["Communication", "Teamwork", "Professional Development"],
    link: "",
  },
  {
    title: "World Robotics Championship",
    issuer: "National Level Competition",
    subject: "Robotics & Automation",
    tags: ["Robotics", "Competition", "Innovation"],
    link: "",
  },
  {
    title: "Tantravihar Volunteering",
    issuer: "College Event",
    subject: "Event Management & Leadership",
    tags: ["Volunteering", "Leadership", "Event Management"],
    link: "",
  },
  {
    title: "Subject Topper",
    issuer: "Vidyalankar Institute of Technology",
    subject: "Electronics Circuit Analysis",
    tags: ["Academic Excellence", "Electronics", "Circuit Analysis"],
    link: "",
  },
];

export const ACHIEVEMENTS = [
  { label: "Current CGPA", value: "9.75" },
  { label: "Cricket Head" },
  { label: "Class Representative" },
  { label: "IIT Bombay Credit Transfer Course" },
  { label: "National Robotics Event Volunteer" },
  { label: "Multiple College Events" },
];

export const CURRENTLY_LEARNING = [
  { title: "Data Analytics", description: "Turning raw data into decisions." },
  { title: "Advanced SQL", description: "Querying with precision." },
  { title: "Power BI", description: "Visual storytelling with data." },
  { title: "Python for Analytics", description: "Pandas, NumPy, and beyond." },
  { title: "GATE Preparation", description: "Strengthening core fundamentals." },
  { title: "Continuous Problem Solving", description: "Building the habit, not just the skill." },
];

export const BEYOND_ENGINEERING = [
  { title: "Sports", caption: "On the field as much as in the classroom.", image: sportsImage },
  { title: "Travel", caption: "New places, new perspective.", image: travelImage },
  { title: "Photography", caption: "Learning to see before learning to shoot.", image: photographyImage },
  { title: "Public Speaking", caption: "Comfortable in front of a room.", image: publicSpeakingImage },
  { title: "Exploring New Places", caption: "Curiosity beyond the syllabus.", image: exploringNewPlacesImage },
  { title: "Volunteering", caption: "Showing up where it's needed.", image: volunteeringImage },
  { title: "Learning", caption: "Never really stops.", image: learningImage },
];

export const PHOTOGRAPHY_CATEGORIES = [
  "Nature",
  "Travel",
  "Architecture",
  "Campus",
  "Sports",
  "Sunsets",
  "Street Photography",
];

export const STATS = [
  { label: "CGPA", value: 9.75, suffix: "" },
  { label: "Leadership Roles", value: 2, suffix: "+" },
  { label: "Projects", value: 2, suffix: "+" },
  { label: "Major Events", value: 8, suffix: "+" },
  { label: "Certifications", value: 5, suffix: "+" },
  { label: "Years of Learning", value: 3, suffix: "+" },
];
