import { cisco } from "../assets/images";

const pdfFiles = import.meta.glob('../assets/**/*.pdf', { eager: true, query: '?url', import: 'default' });
console.log('PDFs found:', Object.keys(pdfFiles));

const pdf = (name) => {
  const wanted = name.replace(/_Certificate\.pdf$/i, '').toLowerCase();
  const key = Object.keys(pdfFiles).find((k) => k.toLowerCase().includes(wanted));
  return key ? pdfFiles[key] : undefined;

};
import {
    car,
    contact,
    css,
    estate,
    express,
    git,
    github,
    html,
    javascript,
    linkedin,
    mongodb,
    motion,
    mui,
    nextjs,
    nodejs,
    pricewise,
    react,
    redux,
    sass,
    snapgram,
    summiz,
    tailwindcss,
    threads,
    typescript
} from "../assets/icons";

export const skills = [
    {
        imageUrl: css,
        name: "CSS",
        type: "Frontend",
    },
    {
        imageUrl: express,
        name: "Express",
        type: "Backend",
    },
    {
        imageUrl: git,
        name: "Git",
        type: "Version Control",
    },
    {
        imageUrl: github,
        name: "GitHub",
        type: "Version Control",
    },
    {
        imageUrl: html,
        name: "HTML",
        type: "Frontend",
    },
    {
        imageUrl: javascript,
        name: "JavaScript",
        type: "Frontend",
    },
    {
        imageUrl: mongodb,
        name: "MongoDB",
        type: "Database",
    },
    {
        imageUrl: motion,
        name: "Motion",
        type: "Animation",
    },
    {
        imageUrl: mui,
        name: "Material-UI",
        type: "Frontend",
    },
    {
        imageUrl: nextjs,
        name: "Next.js",
        type: "Frontend",
    },
    {
        imageUrl: nodejs,
        name: "Node.js",
        type: "Backend",
    },
    {
        imageUrl: react,
        name: "React",
        type: "Frontend",
    },
    {
        imageUrl: redux,
        name: "Redux",
        type: "State Management",
    },
    {
        imageUrl: sass,
        name: "Sass",
        type: "Frontend",
    },
    {
        imageUrl: tailwindcss,
        name: "Tailwind CSS",
        type: "Frontend",
    },
    {
        imageUrl: typescript,
        name: "TypeScript",
        type: "Frontend",
    }
];

export const certifications = [
    {
        title: "Computer Hardware Basics",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Learned to identify, install and troubleshoot core computer components.",
            "Understood how hardware, firmware and peripherals work together.",
        ],
        contentPdf: pdf('Computer_Hardware_Basics_Certificate.pdf')
    },
    {
        title: "Cyber Threat Management",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Learned how to identify, assess and respond to cyber threats.",
            "Covered risk management and security monitoring concepts.",
        ],
        contentPdf: pdf('Cyber_Threat_Management_Certificate.pdf')
    },
    {
        title: "Data Analytics Essentials",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Learned the basics of collecting, cleaning and analyzing data.",
            "Explored how data supports better decisions.",
        ],
        contentPdf: pdf('Data_Analytics_Essentials_Certificate.pdf')
    },
    {
        title: "Endpoint Security",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Learned how to protect devices from malware and attacks.",
            "Covered endpoint hardening and monitoring fundamentals.",
        ],
        contentPdf: pdf('Endpoint_Security_Certificate.pdf')
    },
    {
        title: "Ethical Hacker",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Learned penetration testing methodology and common attack techniques.",
            "Studied how to find vulnerabilities in order to secure systems.",
        ],
        contentPdf: pdf('Ethical_Hacker_Certificate.pdf')
    },
    {
        title: "Introduction to Cybersecurity",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Covered core security concepts, threats and best practices.",
            "Learned how to protect personal and organizational data.",
        ],
        contentPdf: pdf('Introduction_to_Cybersecurity_Certificate.pdf')
    },
    {
        title: "Introduction to IoT",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Explored how connected devices, sensors and networks interact.",
            "Studied IoT use cases and security considerations.",
        ],
        contentPdf: pdf('Introduction_to_IoT_Certificate.pdf')
    },
    {
        title: "Network Addressing and Basic Troubleshooting",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Learned IP addressing and subnetting basics.",
            "Learned step-by-step methods to diagnose network problems.",
        ],
        contentPdf: pdf('Network_Addressing_and_Basic_Troubleshooting_Certificate.pdf')
    },
    {
        title: "Network Defense",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Studied firewalls, access control and defensive network design.",
            "Learned how to detect and reduce network attacks.",
        ],
        contentPdf: pdf('Network_Defense_Certificate.pdf')
    },
    {
        title: "Network Support and Security",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Covered network support tasks and common security measures.",
            "Learned how to keep networks secure and reliable.",
        ],
        contentPdf: pdf('Network_Support_and_Security_Certificate.pdf')
    },
    {
        title: "Networking Basics",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Learned how networks, protocols and the internet work.",
            "Covered network components, models and common services.",
        ],
        contentPdf: pdf('Networking_Basics_Certificate.pdf')
    },
    {
        title: "Networking Devices and Initial Configuration",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Learned basic configuration of switches and routers.",
            "Learned how network devices connect and communicate.",
        ],
        contentPdf: pdf('Networking_Devices_and_Initial_Configuration_Certificate.pdf')
    },
    {
        title: "Operating Systems Basics",
        company_name: "Cisco Networking Academy",
        icon: cisco,
        date: "May 2024",
        points: [
            "Studied how operating systems manage files, processes and hardware.",
            "Learned command line and basic system administration.",
        ],
        contentPdf: pdf('Operating_Systems_Basics_Certificate.pdf')
    },
];

export const socialLinks = [
    {
        name: 'Contact',
        iconUrl: contact,
        link: '/contact',
    },
    {
        name: 'GitHub',
        iconUrl: github,
        link: 'https://github.com/YourGitHubUsername',
    },
    {
        name: 'LinkedIn',
        iconUrl: linkedin,
        link: 'https://www.linkedin.com/in/YourLinkedInUsername',
    }
];

export const projects = [
    {
        iconUrl: pricewise,
        theme: 'btn-back-red',
        name: 'Amazon Price Tracker',
        description: 'Developed a web application that tracks and notifies users of price changes for products on Amazon, helping users find the best deals.',
        link: 'https://github.com/adrianhajdin/pricewise',
    },
    {
        iconUrl: threads,
        theme: 'btn-back-green',
        name: 'Full Stack Threads Clone',
        description: 'Created a full-stack replica of the popular discussion platform "Threads," enabling users to post and engage in threaded conversations.',
        link: 'https://github.com/adrianhajdin/threads',
    },
    {
        iconUrl: car,
        theme: 'btn-back-blue',
        name: 'Car Finding App',
        description: 'Designed and built a mobile app for finding and comparing cars on the market, streamlining the car-buying process.',
        link: 'https://github.com/adrianhajdin/project_next13_car_showcase',
    },
    {
        iconUrl: snapgram,
        theme: 'btn-back-pink',
        name: 'Full Stack Instagram Clone',
        description: 'Built a complete clone of Instagram, allowing users to share photos and connect with friends in a familiar social media environment.',
        link: 'https://github.com/adrianhajdin/social_media_app',
    },
    {
        iconUrl: estate,
        theme: 'btn-back-black',
        name: 'Real-Estate Application',
        description: 'Developed a web application for real estate listings, facilitating property searches and connecting buyers with sellers.',
        link: 'https://github.com/adrianhajdin/projects_realestate',
    },
    {
        iconUrl: summiz,
        theme: 'btn-back-yellow',
        name: 'AI Summarizer Application',
        description: 'App that leverages AI to automatically generate concise & informative summaries from lengthy text content, or blogs.',
        link: 'https://github.com/adrianhajdin/project_ai_summarizer',
    }
];