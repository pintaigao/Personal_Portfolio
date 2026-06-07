import './Navbar.scss'

export default function Navbar() {
  /*
    中文: Navbar 渲染固定顶部导航，链接使用页面内锚点跳转到对应区域。
    English: Navbar renders the fixed top navigation with in-page anchor links to each section.
  */
  return (
    <nav>
      <div className="nav-logo">TH.DEV</div>
      <div className="nav-links">
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  )
}
