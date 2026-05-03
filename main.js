import React from "https://esm.sh/react@18";
import { createRoot } from "https://esm.sh/react-dom@18/client";

const h = React.createElement;

const contactLinks = [
  {
    label: "Email",
    href: "mailto:shukla98satyam@gmail.com",
    value: "shukla98satyam@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/satyam-shukla-a0a609151/",
    value: "satyam-shukla-a0a609151",
  },
  {
    label: "GitHub",
    href: "https://github.com/Satyam6458",
    value: "Satyam6458",
  },
];

const stats = [
  { value: "2+ years", label: "full-stack experience" },
  { value: "4 systems", label: "featured in the resume" },
  { value: "React + Node", label: "primary product stack" },
  { value: "Web + Mobile + Cloud", label: "multi-platform delivery" },
];

const platformFocus = [
  {
    title: "Android Developer",
    detail: "React Native, Android delivery, and mobile-ready workflows from the resume.",
  },
  {
    title: "iOS Support",
    detail: "Cross-platform thinking for iOS-ready product experiences and shared codebases.",
  },
  {
    title: "AWS",
    detail: "Cloud positioning for modern deployment, infrastructure awareness, and delivery.",
  },
];

const skills = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript (basic)", "Java", "PHP"],
  },
  {
    title: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "TailwindCSS", "Responsive Design"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "Java Spring Boot", "REST APIs"],
  },
  {
    title: "Data",
    items: ["MySQL", "PostgreSQL", "SQL", "Relational schema design"],
  },
  {
    title: "Architecture",
    items: ["MVC", "RESTful Services", "Component-based Design"],
  },
  {
    title: "Tools",
    items: [
      "Git",
      "GitHub",
      "Bitbucket",
      "CI/CD basics",
      "Docker (basic)",
      "GCP",
      "AWS",
    ],
  },
  {
    title: "Mobile",
    items: ["Android", "Android Development", "iOS", "React Native"],
  },
];

const experience = [
  {
    company: "Erish Consultancy and Solutions",
    role: "Full Stack Developer",
    period: "Nov 2024 – Present",
    location: "Remote / New Delhi",
    bullets: [
      "Developing scalable and responsive web applications using React.js for frontend and Node.js with Express.js for backend.",
      "Integrated RESTful APIs and ensured secure user authentication and authorization using JWT.",
      "Designed and implemented modern UI components using reusable functional components, hooks, and TailwindCSS.",
      "Worked closely with backend and database teams to optimize API performance and ensure smooth client-server communication.",
      "Maintaining clean, well-documented code and version control using Git and GitHub for collaborative development.",
    ],
  },
  {
    company: "Arosys / Vyakar Technologies",
    role: "Web Developer / Junior Java Developer",
    period: "Jul 2021 – Jun 2024",
    location: "Bhilai, C.G.",
    bullets: [
      "Developed scalable web applications using React.js for the front-end, Node.js for the back-end, and Java Spring Boot for server-side operations.",
      "Created reusable components and optimized state management in React.js, improving application efficiency and user experience.",
      "Implemented and integrated RESTful APIs with React and Node.js, ensuring seamless data flow and efficient system communication.",
      "Designed and developed comprehensive CRM system features using Java and Spring Boot, enhancing data management and user interaction capabilities.",
      "Collaborated with cross-functional teams to design, implement, and refine system features, ensuring alignment with business requirements.",
      "Followed SDLC methodologies and utilized Java 8 multithreading, Generics, and Collections to build robust, scalable solutions.",
    ],
  },
  {
    company: "Arosys Technologies",
    role: "Software Engineer Internship",
    period: "Feb 2021 – Jul 2021",
    location: "Bhilai, C.G.",
    bullets: [
      "Worked on the Arosys Leave Track application designed to manage employee leave efficiently.",
      "Assisted in building frontend features and collaborated on backend tasks using Java and basic web technologies.",
      "Contributed to database schema design, testing, and deployment activities during the internship.",
    ],
  },
];

const projects = [
  {
    title: "School Navi ERP & JapaKing App",
    period: "Nov 2024 – Present",
    summary:
      "Full-featured school management and Japanese learning ecosystem, built with web and mobile surfaces.",
    bullets: [
      "Built full-stack system using React.js and Node.js with PostgreSQL.",
      "Developed REST APIs for authentication and role-based access.",
      "Created web and mobile apps using React and React Native.",
    ],
    tech: ["React.js", "Node.js", "React Native", "PostgreSQL", "TailwindCSS"],
    links: [
      { label: "School ERP", href: "https://admin.mirai.healthcare/" },
      { label: "JapaKing Website", href: "https://japaking.online/" },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.nihongomaster",
      },
    ],
  },
  {
    title: "Meetify - Meeting Scheduler",
    period: "Nov 2025 – Present",
    summary:
      "A personalized scheduling platform that lets clients see availability and reserve meetings in real time.",
    bullets: [
      "Developed a personalized booking platform where clients can instantly see real-time availability and reserve meetings.",
      "Integrated Google Calendar and Outlook APIs for automatic scheduling, reminders, and conflict prevention.",
      "Tech stack centered on React.js, Node.js, Express.js, PostgreSQL, and TailwindCSS.",
    ],
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
    links: [{ label: "Live Site", href: "https://meetify.co.in/" }],
  },
  {
    title: "LeadAngel - CRM Routing System",
    period: "CRM automation",
    summary:
      "Lead routing and dashboard work for CRM operations, with a focus on data accuracy and routing logic.",
    bullets: [
      "Built dashboards and routing logic for lead management.",
      "Improved data matching accuracy and automation workflows.",
      "Worked with React.js, Node.js, Core Java, Spring Boot, and MySQL.",
    ],
    tech: ["React.js", "Node.js", "Spring Boot", "MySQL"],
    links: [],
  },
  {
    title: "Arosys Leave Track",
    period: "Internship project",
    summary:
      "Employee leave management portal with admin workflows, reporting, and approval handling.",
    bullets: [
      "Developed leave management system using PHP and MySQL.",
      "Built admin panel and reporting features.",
      "Improved internal workflow for leave application and review.",
    ],
    tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    links: [{ label: "Live Intranet", href: "https://intranet.arosys.com/" }],
  },
];

const education = [
  {
    degree: "MCA",
    institute: "CSVTU, Bhilai Institute of Technology",
    period: "2018 – 2021",
    score: "79.71%",
  },
  {
    degree: "BCA",
    institute: "Govt. V.Y.T. Autonomous College",
    period: "2015 – 2018",
    score: "68.43%",
  },
];

const additionalInfo = [
  "Strong problem-solving and analytical skills.",
  "Experience working in collaborative and distributed teams.",
  "Passionate about learning cloud technologies and scalable system design.",
];

function App() {
  return h(
    "div",
    { className: "page-shell" },
    h("div", { className: "page-glow glow-a" }),
    h("div", { className: "page-glow glow-b" }),
    h(
      "header",
      { className: "topbar" },
      h("div", { className: "brand" }, "Satyam Shukla"),
      h(
        "nav",
        { className: "nav" },
        h("a", { href: "#about" }, "About"),
        h("a", { href: "#experience" }, "Experience"),
        h("a", { href: "#projects" }, "Projects"),
        h("a", { href: "#contact" }, "Contact")
      ),
      h(
        "a",
        { className: "topbar-link", href: "./assets/Satyam_Shukla_Resume.pdf", download: true },
        "Download Resume"
      )
    ),
    h(
      "main",
      { className: "content" },
      h(
        "section",
        { className: "hero" },
        h(
          "div",
          { className: "hero-copy" },
          h("div", { className: "eyebrow" }, "Full Stack Developer"),
          h("h1", null, "Satyam Shukla"),
          h(
            "p",
            { className: "hero-text" },
            "Full-Stack Developer with 2+ years of experience building modern web applications using React.js, Node.js, and Java Spring Boot. I also work across Android, iOS, and AWS-backed delivery. I focus on reusable UI, strong API design, clean data flow, and reliable product delivery."
          ),
          h(
            "div",
            { className: "hero-actions" },
            h("a", { className: "button button-primary", href: "#projects" }, "View Projects"),
            h("a", { className: "button button-secondary", href: "./assets/Satyam_Shukla_CV.pdf", download: true }, "Download CV")
          ),
          h(
            "div",
            { className: "contact-inline" },
            contactLinks.map((item) =>
              h(
                "a",
                { key: item.label, href: item.href, target: "_blank", rel: "noreferrer" },
                h("span", { className: "contact-label" }, item.label),
                h("span", { className: "contact-value" }, item.value)
              )
            )
          )
        ),
        h(
          "div",
          { className: "hero-visual" },
          h("div", { className: "portrait-ring" }),
          h("img", {
            className: "portrait",
            src: "./assets/SatyamPhoto.jpeg",
            alt: "Satyam Shukla portrait",
          }),
          h(
            "div",
            { className: "hero-badges" },
            h("div", null, "React.js"),
            h("div", null, "Node.js"),
            h("div", null, "Java"),
            h("div", null, "Android"),
            h("div", null, "iOS"),
            h("div", null, "AWS"),
            h("div", null, "PostgreSQL")
          )
        )
      ),
      h(
        "section",
        { className: "stats-grid" },
        stats.map((stat) =>
          h(
            "article",
            { key: stat.label, className: "stat-card" },
            h("strong", null, stat.value),
            h("span", null, stat.label)
          )
        )
      ),
      h(
        "section",
        { className: "platform-grid" },
        platformFocus.map((item) =>
          h(
            "article",
            { key: item.title, className: "platform-card" },
            h("span", { className: "platform-kicker" }, "Focus"),
            h("h3", null, item.title),
            h("p", null, item.detail)
          )
        )
      ),
      h(
        "section",
        { className: "panel", id: "about" },
        h("div", { className: "section-kicker" }, "Summary"),
        h(
          "div",
          { className: "summary-grid" },
          h(
            "div",
            null,
            h("h2", null, "About"),
            h(
              "p",
              { className: "lead" },
              "I build scalable full-stack products that are easy to use, easy to maintain, and ready for collaborative teams. My work spans React.js, Node.js, Java Spring Boot, React Native, Android, iOS, AWS, REST APIs, SQL databases, and cloud-aware delivery."
            )
          ),
          h(
            "div",
            { className: "mini-card" },
            h("div", { className: "mini-label" }, "Contact"),
            h("div", { className: "mini-value" }, "shukla98satyam@gmail.com"),
            h("div", { className: "mini-value" }, "+91-9340926124"),
            h("div", { className: "mini-note" }, "Bhilai, India")
          )
        )
      ),
      h(
        "section",
        { className: "panel", id: "skills" },
        h("div", { className: "section-kicker" }, "Technical Skills"),
        h("h2", null, "Stack that shows up across the resume"),
        h(
          "div",
          { className: "skills-grid" },
          skills.map((group) =>
            h(
              "article",
              { key: group.title, className: "skill-card" },
              h("h3", null, group.title),
              h(
                "div",
                { className: "chip-row" },
                group.items.map((item) => h("span", { key: item, className: "chip" }, item))
              )
            )
          )
        )
      ),
      h(
        "section",
        { className: "panel", id: "experience" },
        h("div", { className: "section-kicker" }, "Experience"),
        h("h2", null, "Roles and delivery focus"),
        h(
          "div",
          { className: "timeline" },
          experience.map((job) =>
            h(
              "article",
              { key: job.company, className: "timeline-item" },
              h("div", { className: "timeline-dot" }),
              h(
                "div",
                { className: "timeline-card" },
                h(
                  "div",
                  { className: "timeline-head" },
                  h("div", null, h("h3", null, job.role), h("p", null, job.company)),
                  h(
                    "div",
                    { className: "timeline-meta" },
                    h("span", null, job.period),
                    h("span", null, job.location)
                  )
                ),
                h(
                  "ul",
                  null,
                  job.bullets.map((point) => h("li", { key: point }, point))
                )
              )
            )
          )
        )
      ),
      h(
        "section",
        { className: "panel", id: "projects" },
        h("div", { className: "section-kicker" }, "Projects"),
        h("h2", null, "Resume-backed products and live links"),
        h(
          "div",
          { className: "project-grid" },
          projects.map((project) =>
            h(
              "article",
              { key: project.title, className: "project-card" },
              h(
                "div",
                { className: "project-top" },
                h(
                  "div",
                  null,
                  h("h3", null, project.title),
                  h("p", null, project.period)
                ),
                project.links.length
                  ? h(
                      "div",
                      { className: "project-links" },
                      project.links.map((link) =>
                        h(
                          "a",
                          { key: link.label, href: link.href, target: "_blank", rel: "noreferrer" },
                          link.label
                        )
                      )
                    )
                  : null
              ),
              h("p", { className: "project-summary" }, project.summary),
              h(
                "ul",
                { className: "project-bullets" },
                project.bullets.map((point) => h("li", { key: point }, point))
              ),
              h(
                "div",
                { className: "chip-row compact" },
                project.tech.map((tech) => h("span", { key: tech, className: "chip chip-soft" }, tech))
              )
            )
          )
        )
      ),
      h(
        "section",
        { className: "panel split-panel" },
        h(
          "div",
          { className: "split-block" },
          h("div", { className: "section-kicker" }, "Education"),
          h("h2", null, "Academic background"),
          h(
            "div",
            { className: "education-list" },
            education.map((item) =>
              h(
                "article",
                { key: item.degree, className: "education-card" },
                h(
                  "div",
                  { className: "education-head" },
                  h("div", null, h("h3", null, item.degree), h("p", null, item.institute)),
                  h("span", null, item.period)
                ),
                h("strong", null, item.score)
              )
            )
          )
        ),
        h(
          "div",
          { className: "split-block" },
          h("div", { className: "section-kicker" }, "Additional Information"),
          h("h2", null, "What rounds out the profile"),
          h(
            "ul",
            { className: "info-list" },
            additionalInfo.map((item) => h("li", { key: item }, item))
          )
        )
      ),
      h(
        "section",
        { className: "panel contact-panel", id: "contact" },
        h("div", { className: "section-kicker" }, "Contact"),
        h("h2", null, "Ready for GitHub Pages and direct sharing"),
        h(
          "p",
          { className: "lead compact-lead" },
          "The portfolio is structured as a static React site, so it can be pushed straight to GitHub Pages without a backend."
        ),
        h(
          "div",
          { className: "hero-actions contact-actions" },
          h("a", { className: "button button-primary", href: "mailto:shukla98satyam@gmail.com" }, "Email me"),
          h("a", { className: "button button-secondary", href: "https://github.com/Satyam6458", target: "_blank", rel: "noreferrer" }, "GitHub"),
          h("a", { className: "button button-secondary", href: "https://www.linkedin.com/in/satyam-shukla-a0a609151/", target: "_blank", rel: "noreferrer" }, "LinkedIn")
        )
      )
    ),
    h(
      "footer",
      { className: "footer" },
      h("span", null, "Built from resume data and prepared for static GitHub deployment."),
      h("span", null, "React.js portfolio")
    )
  );
}

document.title = "Satyam Shukla | Full Stack Portfolio";
createRoot(document.getElementById("root")).render(h(App));
