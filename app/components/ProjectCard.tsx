import { IoMdArrowDropright } from "react-icons/io";
import { FaGithub } from "react-icons/fa";

const techColors: Record<string, { bg: string; text: string }> = {
    "Chrome Extension API": { bg: "#4285F4", text: "#FFFFFF" },
    "Google Maps API": { bg: "#4285F4", text: "#FFFFFF" },
    "Javascript": { bg: "#F7DF1E", text: "#000000" },
    "Python": { bg: "#FFD43B", text: "#000000" },
    "Hugging Face": { bg: "#FFD21E", text: "#000000" },
    "React Native + Expo": { bg: "#61DAFB", text: "#000000" },
    "React": { bg: "#61DAFB", text: "#000000" },
    "FastAPI": { bg: "#009688", text: "#FFFFFF" },
    "Supabase": { bg: "#3ECF8E", text: "#000000" },
    "Docker": { bg: "#2496ED", text: "#FFFFFF" },
    "React + Typescript": { bg: "#3178C6", text: "#FFFFFF" },
    "ExpressJS": { bg: "#000000", text: "#FFFFFF" },
    "Express.js": { bg: "#000000", text: "#FFFFFF" },
    "PostgreSQL": { bg: "#4169E1", text: "#FFFFFF" },
    "Firebase": { bg: "#FFCA28", text: "#000000" },
    "MongoDB": { bg: "#47A248", text: "#FFFFFF" },
    "Gemini API": { bg: "#8E75B2", text: "#FFFFFF" },
    "PyTorch": { bg: "#EE4C2C", text: "#FFFFFF" },
    "torchvision": { bg: "#EE4C2C", text: "#FFFFFF" },
    "OpenCV": { bg: "#5C3EE8", text: "#FFFFFF" },
    "Matplotlib": { bg: "#11557C", text: "#FFFFFF" },
    "NumPy": { bg: "#013243", text: "#FFFFFF" },
};

const defaultTechColor = { bg: "#E5E7EB", text: "#1F2937" };

interface ProjectCardProps {
    image: string;
    link: string;
    demoLink?: string;
    title: string;
    description: string;
    date: string;
    tech: string;
    problem: string;
    reversed: boolean;
    responsibilities: string[];
}

export default function ProjectCard({title, tech, date, image, link, demoLink, problem, description, responsibilities, reversed}: ProjectCardProps) {
    return (
        <div
            className={`flex flex-col gap-15 lg:flex-row lg:items-start ${
                reversed ? "lg:flex-row-reverse" : ""
            }`}
        >
            <div className="relative w-full md:w-[75%] md:self-center lg:w-[45%] lg:self-auto">
                {/* Blue square behind image */}
                <div className="absolute top-4 left-4 w-full h-full rounded-3xl bg-blue-500" />

                {/* Project image */}
                <img
                    src={image}
                    alt={title}
                    className="relative z-10 w-full rounded-3xl object-cover transition-transform duration-300 hover:-translate-y-2 hover:scale-105"
                />
            </div>
            <div className="flex w-full flex-col gap-6 lg:w-[55%]">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
                    <p className="text-base text-gray-500 sm:text-lg">{date}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {tech.split(",").map((item) => {
                        const name = item.trim();
                        const color = techColors[name] ?? defaultTechColor;
                        return (
                            <span
                                key={name}
                                className="rounded-full px-3 py-1 text-sm font-semibold sm:text-base"
                                style={{ backgroundColor: color.bg, color: color.text }}
                            >
                                {name}
                            </span>
                        );
                    })}
                </div>
                <p className="text-sm leading-7 text-slate-700 sm:text-base">{description}</p>
                <ul className="list-disc pl-5 mt-4 space-y-2 text-sm sm:text-base">
                    {responsibilities.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
                <div className="flex flex-col items-start gap-4">
                    <a href={link} className="flex border-2 border-blue-500 bg-white text-blue-500 hover:bg-blue-500 hover:text-white transition-colors rounded-full px-5 py-2 text-lg font-semibold gap-2 items-center sm:text-xl"> <FaGithub /> Learn More <IoMdArrowDropright /> </a>
                    {demoLink && (
                        <a href={demoLink} className="flex border-2 border-blue-500 bg-white text-blue-500 hover:bg-blue-500 hover:text-white transition-colors rounded-full px-5 py-2 text-lg font-semibold gap-2 items-center sm:text-xl"> Demo <IoMdArrowDropright /> </a>
                    )}
                </div>
            </div>
        </div>
    );
}