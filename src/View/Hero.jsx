import { ArrowIcon } from './Icons.jsx'
import './Hero.scss'

const stats = [
  { value: '7+', label: 'Years Experience' },
  { value: '$500K', label: 'GMV Driven' },
  { value: '3K+', label: 'Daily Creators' },
  { value: '50%', label: 'Retention Uplift' },
]

export default function Hero() {
  /*
    中文: Hero 渲染首页首屏，包含姓名、职位介绍、CTA 和核心数据；stats 数组驱动右侧数据格子。
    English: Hero renders the first viewport with name, role copy, CTAs, and key metrics; the stats array drives the right-side metric grid.
  */
  return (
    <section id="hero">
      <div className="hero-left">
        <div className="hero-tag">Software Engineer · Chicago, IL</div>
        <h1 className="hero-name">
          TEDDY
          <br />
          <span>HE</span>
        </h1>
        <p className="hero-title">FULL STACK ENGINEER</p>
        <p className="hero-desc">
          7+ years building scalable frontend systems and data-driven product experiences.
          Specializing in React, Angular, and TypeScript - from creator platforms to enterprise frameworks.
        </p>
        <div className="hero-cta">
          <a href="#contact" className="btn-primary">
            <ArrowIcon />
            Get in Touch
          </a>
          <a href="#experience" className="btn-ghost">View Work</a>
        </div>
      </div>
      <div className="hero-right">
        <div className="hero-stats">
          {stats.map((stat) => (
            <div className="stat-box" key={stat.label}>
              <span className="stat-num">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
