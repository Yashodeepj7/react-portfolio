import React from "react";
import { CgCPlusPlus } from "react-icons/cg";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiPython,
  DiGit,
  DiJava,
  DiHtml5,
  DiCss3,
} from "react-icons/di";
import {
  SiRedis,
  SiFirebase,
  SiNextdotjs,
  SiSolidity,
  SiPostgresql,
  SiPostman,
  SiGithub,
  SiTailwindcss,
  SiBootstrap,
  SiVite,
  SiExpress,
  SiMysql,
} from "react-icons/si";
import { TbBrandGolang } from "react-icons/tb";
import "./About.css";

const TECH_STACK = [
  { name: "GitHub", Icon: SiGithub },
  { name: "Postman", Icon: SiPostman },
  { name: "Vite", Icon: SiVite },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
  { name: "Bootstrap", Icon: SiBootstrap },
  { name: "HTML5", Icon: DiHtml5 },
  { name: "CSS3", Icon: DiCss3 },
  { name: "Express.js", Icon: SiExpress },
  { name: "MySQL", Icon: SiMysql },
  { name: "C++", Icon: CgCPlusPlus },
  { name: "JavaScript", Icon: DiJavascript1 },
  { name: "Go", Icon: TbBrandGolang },
  { name: "Node.js", Icon: DiNodejs },
  { name: "React", Icon: DiReact },
  { name: "Solidity", Icon: SiSolidity },
  { name: "MongoDB", Icon: DiMongodb },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Git", Icon: DiGit },
  { name: "Firebase", Icon: SiFirebase },
  { name: "Redis", Icon: SiRedis },
  { name: "PostgreSQL", Icon: SiPostgresql },
  { name: "Python", Icon: DiPython },
  { name: "Java", Icon: DiJava },
];

function TechMarqueeRow({ items, direction }) {
  return (
    <div className={`tech-scroll-row ${direction}`} aria-hidden="true">
      <div className="tech-scroll-track">
        {[...items, ...items].map((item, index) => {
          const IconComponent = item.Icon;
          return (
            <div
              className="tech-scroll-card"
              key={`${direction}-${item.name}-${index}`}
              title={item.name}
            >
              <div className="icon-wrapper">
                <IconComponent />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TechstackScroll() {
  const splitIndex = Math.ceil(TECH_STACK.length / 2) + 1;
  const firstRowIcons = TECH_STACK.slice(0, splitIndex);
  const secondRowIcons = TECH_STACK.slice(splitIndex);

  return (
    <div className="tech-scroll-wrapper">
      <ul className="visually-hidden" aria-label="Technologies and tools">
        {TECH_STACK.map(({ name }) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <TechMarqueeRow items={firstRowIcons} direction="rtl" />
      <TechMarqueeRow items={secondRowIcons} direction="ltr" />
    </div>
  );
}

export default TechstackScroll;
