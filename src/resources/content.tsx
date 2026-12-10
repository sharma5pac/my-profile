import type { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Emunot Sharma",
  lastName: "Emmanuel",
  name: "Emunot Sharma Emmanuel",
  role: "Creative Designer & IT Specialist | Software Developer | Cybersecurity Learner",
  avatar: "/images/avatar.jpg",
  email: "emunotsharma@gmail.com",
  location: "Kampala, Uganda",
  timeZone: "Africa/Kampala",
  languages: ["English", "Luganda"], // Luganda is common in Uganda
};

const newsletter: Newsletter = {
  display: false,
  title: `Subscribe to ${person.firstName}'s Newsletter`,
  description: "My weekly newsletter about creativity and technology",
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/sharma5pac",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/sharma-emmanuel/",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
  {
    name: "Phone",
    icon: "phone",
    link: "tel:+256754428128",
    essential: true,
  },
  {
    name: "WhatsApp",
    icon: "whatsapp",
    link: "https://wa.me/256754428128",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: `/api/og/generate?title=${encodeURIComponent(`${person.name} — Portfolio`)}`,
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio of ${person.name} — Creative Designer, IT Specialist, software developer and cybersecurity learner based in Kampala, Uganda.`,
  headline: "Move people, not just screens.",
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">TechCrunch Limited</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/techcrunch-limited-website",
  },
  subline: (
    <>
      I'm Emunot, a <Text as="span" size="xl" weight="strong">Creative Designer & IT Specialist</Text> based in Kampala, Uganda. 
      I also build software and study application security — always learning, and always curious about how systems work.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, Creative Designer, IT Specialist, software developer and cybersecurity learner from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        <Text>
          I am a Kampala-based Creative Designer, IT Specialist, self-taught software developer and
          cybersecurity learner with 3 years of hands-on experience across Uganda's graphics and
          technology sectors. I started out in graphic design and high-volume print production, and
          over time expanded into computer programming, building software, and learning how systems
          and networks operate under the hood.
        </Text>
        <Text>
          Through practical workplace experience, personal projects, and ongoing independent study,
          I continue building my skills in Python, web development, Linux, and application security
          research. I am still learning every day and am particularly interested in online privacy,
          anonymity, internet censorship, and technologies that help people access information
          safely.
        </Text>
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Tech Crunch Limited, Kampala",
        timeframe: "Present",
        role: "Computer Programmer & Creative Designer",
        achievements: [
          "Design and produce motion graphics and visual assets using Adobe Creative Suite and CapCut.",
          "Manage social media content scheduling and review engagement metrics using Meta Business Suite.",
          "Apply AI analysis tools to support design workflows and data handling, alongside lightweight programming and web tasks.",
        ],
        images: [],
      },
      {
        company: "Nasser Road, Kampala",
        timeframe: "Previous",
        role: "Graphics Designer & Printing Specialist",
        achievements: [
          "Worked in a fast-paced production environment handling high-volume graphic design and commercial printing orders.",
          "Provided Microsoft Word formatting and typesetting services for professional documents and academic papers.",
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education & Certifications",
    institutions: [
      {
        name: "Kyadondo Secondary School",
        description: "Uganda Advanced Certificate of Education (UACE — A Level) · Completed",
      },
      {
        name: "Kawempe Muslim Secondary School",
        description: "Uganda Certificate of Education (UCE — O Level) · Completed",
      },
      {
        name: "Tech Crunch Limited",
        description: "Certificate in Designing, WordPress & Programming · Completed",
      },
      {
        name: "Independent study",
        description: "Technical documentation, online courses and hands-on software projects · Ongoing",
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical skills",
    skills: [
      {
        title: "Programming & Web",
        description:
          "Python, JavaScript, TypeScript, React, Vite, HTML, CSS, WordPress and lightweight computer programming.",
        tags: [
          { name: "Python" },
          { name: "JavaScript", icon: "javascript" },
          { name: "TypeScript" },
          { name: "React" },
          { name: "Vite" },
          { name: "HTML & CSS" },
          { name: "WordPress" },
        ],
        images: [],
      },
      {
        title: "Software Development",
        description: "C#/.NET, WPF, API integration, debugging and functional testing.",
        tags: [
          { name: "C# / .NET" },
          { name: "WPF" },
          { name: "API Integration" },
          { name: "Debugging" },
          { name: "Functional Testing" },
        ],
        images: [],
      },
      {
        title: "Security Research (Learning)",
        description:
          "Web and API security testing, authentication and authorization concepts, basic reconnaissance, evidence collection and technical reporting.",
        tags: [
          { name: "Web Security" },
          { name: "API Security" },
          { name: "Authentication" },
          { name: "Reconnaissance" },
          { name: "Technical Reporting" },
        ],
        images: [],
      },
      {
        title: "Design & Media",
        description:
          "Adobe Photoshop, Illustrator, Premiere Pro, After Effects, CapCut, Figma, Canva, motion graphics, video editing and print typesetting.",
        tags: [
          { name: "Photoshop" },
          { name: "Illustrator" },
          { name: "Premiere Pro" },
          { name: "After Effects" },
          { name: "CapCut" },
          { name: "Figma", icon: "figma" },
          { name: "Canva" },
        ],
        images: [],
      },
      {
        title: "Tools & Platforms",
        description: "Linux, Git, GitHub, Meta Business Suite, Microsoft Word and AI analysis tools.",
        tags: [
          { name: "Linux" },
          { name: "Git" },
          { name: "GitHub", icon: "github" },
          { name: "Meta Business Suite" },
          { name: "AI Analysis Tools" },
        ],
        images: [],
      },
    ],
  },
  focus: {
    display: true,
    title: "Interests & strengths",
    interests: [
      "Tor and privacy technologies",
      "Internet censorship and circumvention",
      "Online anonymity and surveillance",
      "Secure communication",
      "Digital rights and internet freedom",
      "Privacy challenges in Uganda and Africa",
    ],
    strengths: [
      "Continuous self-directed learner",
      "Problem-solving",
      "Independent research",
      "Technical troubleshooting",
      "Leadership and client delivery",
      "Creativity and attention to detail",
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [
    {
      src: "/about-profile.png",
      alt: "Emunot Sharma Emmanuel",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
