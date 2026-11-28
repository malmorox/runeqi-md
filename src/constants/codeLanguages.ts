import { SiPhp, SiMysql, SiGnubash } from "react-icons/si";
import { FaHtml5, FaCss3Alt, FaJava, FaPython } from "react-icons/fa";
import { TbBrandCSharp, TbBrandCpp } from "react-icons/tb";
import { BiLogoJavascript, BiLogoTypescript } from "react-icons/bi";
import { BsFiletypeJson } from "react-icons/bs";

// 12 lenguajes más comunes
export const POPULAR_CODE_LANGUAGES = [
    { name: 'JavaScript', value: 'javascript', icon: BiLogoJavascript },
    { name: 'TypeScript', value: 'typescript', icon: BiLogoTypescript },
    { name: 'Python', value: 'python', icon: FaPython },
    { name: 'Java', value: 'java', icon: FaJava },
    { name: 'C++', value: 'cpp', icon: TbBrandCpp },
    { name: 'C#', value: 'csharp', icon: TbBrandCSharp },
    { name: 'HTML', value: 'html', icon: FaHtml5 },
    { name: 'CSS', value: 'css', icon: FaCss3Alt },
    { name: 'SQL', value: 'sql', icon: SiMysql },
    { name: 'Bash', value: 'bash', icon: SiGnubash },
    { name: 'JSON', value: 'json', icon: BsFiletypeJson },
    { name: 'PHP', value: 'php', icon: SiPhp }
];
