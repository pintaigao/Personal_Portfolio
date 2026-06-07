import SectionHeader from './SectionHeader.jsx'
import './Experience.scss'

const experiences = [
  {
    company: 'RAKUTEN REWARDS',
    period: 'FEB 2020 - DEC 2025',
    role: 'Software Engineer II · Chicago, IL',
    points: [
      'Built frontend monetization experiences serving 3,000+ creators daily, driving over $500K GMV through affiliate link generation.',
      'Architected Creator Performance Analytics Dashboard with multi-dimensional traffic insights to maximize affiliate revenue.',
      'Shipped Welcome Bonus program - surfaced 5x bonus eligibility and task completion progress, driving 10%+ new creator growth.',
      'Redesigned creator onboarding with email-gated verification and social linking, improving 30-day active retention by 50%.',
      'Led enterprise-scale Angular/TypeScript framework migration, refactored async data flows with RxJS, reduced technical debt.',
      'Extracted reusable UI components into a standalone Angular Library; established Storybook reference site with 100+ examples.',
    ],
  },
  {
    company: 'GOODLOOKING TECHNOLOGY',
    period: 'FEB 2019 - OCT 2019',
    role: 'Software Engineer · Austin, TX',
    points: [
      'Built and maintained a home healthcare CMS and social platform with React and PHP, centralized state with Redux.',
      'Designed RESTful APIs; optimized SQL queries and API logic to reduce frontend HTTP requests and boost load speed.',
    ],
  },
  {
    company: 'VIAFLY INC.',
    period: 'JAN 2018 - JAN 2019',
    role: 'Software Engineer · New York, NY',
    points: [
      'Built a local online marketplace in React and Redux with interactive reusable components and optimized web state management.',
      'Full-stack contributions: frontend testing with Jest & Enzyme, backend servers with Ruby on Rails.',
    ],
  },
]

export default function Experience() {
  /*
    中文: Experience 渲染工作经历列表，每条经历由公司、周期、角色和成果 bullet 组成。
    English: Experience renders the work history list. Each item contains company, period, role, and achievement bullets.
  */
  return (
    <section id="experience">
      <SectionHeader number="02" title="EXPERIENCE" />
      <div className="exp-list">
        {experiences.map((experience) => (
          <article className="exp-item fade-in visible" key={experience.company}>
            <div className="exp-top">
              <div className="exp-company">{experience.company}</div>
              <div className="exp-period">{experience.period}</div>
            </div>
            <div className="exp-role">{experience.role}</div>
            <ul className="exp-points">
              {experience.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
