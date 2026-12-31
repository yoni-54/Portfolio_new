export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title:
      " I listen, ask the right questions, and keep communication flowing every step of the way.",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "h-full ml-auto",
    titleClassName: "justify-end text-white",
    img: "/collaboration.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: " Tech explorer constantly improving and iterating",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/code.svg",
  },

  {
    id: 5,
    title: "Currently working on a solo Project",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60 bg-indigo-800",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to contact me?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "Healthcare Platform",
    des: "This platform helps healthcare providers manage appointments, patient records, and doctors efficiently.",
    img: "/health.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/appwrite.svg"],
    link: "https://nextjs-healthcare-app-website.vercel.app/",
  },
  {
    id: 2,
    title: "MERN Chat App",
    des: "A real-time messaging application, it allows users to sign up, log in, and chat instantly with others",
    img: "/p4.png",
    iconLists: [
      "/mongodb.svg",
      "/express-js.svg",
      "/react.svg",
      "/nodejs.svg",
      "/socket-io.svg",
    ],
    link: "https://mern-chat-app-iota-tan.vercel.app/",
  },
  {
    id: 3,
    title: "Foundly",
    des: "Foundly is a web-based lost-and-found platform. It allows users to report lost or found items, upload photos, browse listings, and connect directly with item owners through real-time messaging.",
    img: "/foundly.png",
    iconLists: [
      "/next.svg",
      "/ts.svg",
      "/tail.svg",
      "/supabase.svg",
      "/auth0.svg",
    ],
    link: "https://foundly-co.vercel.app/",
  },
  {
    id: 4,
    title: "Gift shop website",
    des: "A Laravel-based gift shop with an admin panel to manage products, categories, and orders.",
    img: "/giftshop_website.jpg",
    iconLists: ["/laravel.svg", "/bootstrap.svg", "/mysql.svg"],
    link: "https://github.com/yoni-54/laravel-giftshop",
  },
];

export const testimonials = [
  {
    quote:
      "I am pleased to recommend Yonatan, who worked at Liktera LLC. He contributed to frontend, backend and database development for a web project, and collaborated with others on API integration and full-stack development. He demonstrated strong skills in writing, debugging, and testing code, consistently delivering quality work on schedule. Yonatan also showed exemplary professionalism, clear communication, and strong problem-solving abilities, both independently and as part of a team. I am confident he will be a valuable asset to any organization.",
    name: "Samuel Gizaw",
    title: "Founder and Manager of Liktera LLC",
  },
  {
    quote:
      "Collaborating with Yonatan was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Yonatan's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Yonatan is the ideal partner.",
    name: "Yohannes",
    title: "Kuraz Technologies",
  },
  /*{
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Ahmed",
      title: "Director of AlphaStream Technologies",
    },
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Daniel Abdissa",
      title: "Director of AlphaStream Technologies",
    },
    {
      quote:
        "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
      name: "Tsion Ayele",
      title: "Director of AlphaStream Technologies",
    }, */
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const techStack = [
  { id: 1, name: "MERN Stack", img: "/mongodb.svg" },
  { id: 2, name: "Next.js", img: "/next.svg" },
  { id: 3, name: "Python", img: "/python.svg" },
  { id: 4, name: "React", img: "/react.svg" },
  { id: 5, name: "Express.js", img: "/express-js.svg" },
  { id: 6, name: "Tailwind CSS", img: "/tail.svg" },
  { id: 7, name: "Laravel", img: "/laravel.svg" },
  { id: 8, name: "MySQL", img: "/mysql.svg" },
  { id: 9, name: "PostgreSQL", img: "/postgres.svg" },
  { id: 10, name: "C#", img: "/c-sharp.svg" },
  { id: 11, name: "TypeScript", img: "/ts.svg" },
  { id: 12, name: "Java", img: "/java.svg" },
];

export const workExperience = [
  {
    id: 1,
    title: "Full-Stack Developer Intern",
    company: "National ID",
    period: "Dec 2025 - Present",
    desc: "Developed a certification feature for a web-based examination platform using React and Spring Boot. Strengthened authentication and authorization, fixed access-control vulnerabilities, and built responsive reusable React components.",
    className: "md:col-span-2",
    thumbnail: "/national-id.svg",
  },
  {
    id: 2,
    title: "Full-Stack Developer",
    company: "Liktera",
    period: "Nov 2025 - Apr 2026",
    desc: "Built an e-commerce website with Next.js, Prisma, and Tailwind CSS. Developed cart, checkout, and account features, created an admin dashboard for products and orders, and optimized the UI and database queries.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Web Developer",
    company: "Kuraz Technologies",
    period: "Jun 2025 - Sep 2025",
    desc: "Led a team of 6+ interns, delivered 3+ responsive landing pages, and built a Discovery Page and real-time chat area. Developed 10+ interactive React and Tailwind CSS components.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "Software Engineering Trainee",
    company: "A2SV",
    period: "Jan 2026 - Jun 2026",
    desc: "Completed intensive data structures and algorithms training, solving problems across core topics and practicing complexity analysis to build efficient solutions under time constraints.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    img: "/git.svg",
    link: "https://github.com/yoni-54",
  },
  {
    id: 2,
    img: "/telegram.svg",
    link: "https://t.me/Yoni_54",
  },
  {
    id: 3,
    img: "/link.svg",
    link: "https://www.linkedin.com/in/yonatan-daniel54",
  },
];
