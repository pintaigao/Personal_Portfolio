import SectionHeader from './SectionHeader.jsx'
import './Skills.scss'

const skills = [
  {
    category: 'Languages',
    items: [
      { label: 'JavaScript', strong: true },
      { label: 'TypeScript', strong: true },
      { label: 'Python', strong: true },
      { label: 'C# · Java · Swift' },
    ],
  },
  {
    category: 'Frontend',
    items: [
      { label: 'React', strong: true },
      { label: 'Angular', strong: true },
      { label: 'Redux · RxJS' },
      { label: 'Next.js · Tailwind' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { label: 'NestJS', strong: true },
      { label: 'ASP.NET', strong: true },
      { label: 'Express' },
      { label: 'PHP · Ruby on Rails' },
    ],
  },
  {
    category: 'Data & Infra',
    items: [
      { label: 'MySQL · MongoDB', strong: true },
      { label: 'Redis · Kafka', strong: true },
      { label: 'Docker · AWS' },
    ],
  },
  {
    category: 'Tooling',
    items: [
      { label: 'Storybook', strong: true },
      { label: 'Figma · Zeplin · Sketch' },
      { label: 'Jest · Enzyme' },
    ],
  },
  {
    category: 'Concepts',
    items: [
      { label: 'Microservices', strong: true },
      { label: 'System Architecture' },
      { label: 'OOP · Data Structures' },
      { label: 'RESTful API Design' },
    ],
  },
]

export default function Skills() {
  /*
    中文: Skills 根据 skills 数据渲染技能卡片，strong 字段决定某一项是否高亮。
    English: Skills renders skill cards from the skills data, and the strong field controls visual emphasis.
  */
  return (
    <section id="skills">
      <SectionHeader number="01" title="SKILLS" />
      <div className="skills-grid fade-in visible">
        {skills.map((group) => (
          <div className="skill-card" key={group.category}>
            <div className="skill-cat">{group.category}</div>
            <div className="skill-list">
              {group.items.map((item) => (
                <span className="skill-line" key={item.label}>
                  {item.strong ? <strong>{item.label}</strong> : item.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
