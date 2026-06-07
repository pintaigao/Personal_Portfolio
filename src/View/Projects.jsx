import SectionHeader from './SectionHeader.jsx'
import './Projects.scss'

const projectTech = ['React', 'Redux', 'Tailwind', 'NestJS', 'ASP.NET', 'MySQL', 'Redis', 'Kafka', 'Docker']

const projectPoints = [
  'React flight portfolio platform unifying flight logging, live tracking, and route review workflows with scalable frontend architecture using Tailwind CSS and centralized state management.',
  'Microservices architecture with NestJS as core application layer and ASP.NET service for ADS-B ingestion and automated schedule execution - enforcing clear domain boundaries for future scaling.',
  'Containerized full-stack platform with Docker, configuring reverse proxy routing and environment separation for a production-ready multi-service release pipeline.',
]

export default function Projects() {
  /*
    中文: Projects 渲染代表项目 Flight Logs，项目技术栈和描述都从数组映射出来，便于扩展更多项目。
    English: Projects renders the featured Flight Logs project. Tech tags and descriptions are mapped from arrays for easier expansion.
  */
  return (
    <section id="projects">
      <SectionHeader number="03" title="PROJECTS" />
      <article className="proj-card fade-in visible">
        <div className="proj-name">FLIGHT LOGS</div>
        <div className="proj-tech">
          {projectTech.map((tech) => (
            <span className="tech-tag" key={tech}>{tech}</span>
          ))}
        </div>
        <ul className="proj-desc">
          {projectPoints.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </article>
    </section>
  )
}
