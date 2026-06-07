import Navbar from './View/Navbar.jsx'
import Hero from './View/Hero.jsx'
import Skills from './View/Skills.jsx'
import Experience from './View/Experience.jsx'
import Projects from './View/Projects.jsx'
import Contact from './View/Contact.jsx'
import Footer from './View/Footer.jsx'

export default function App() {
  /*
    中文: App 是 Vite React 的根组件，只负责把 View 文件夹里的 section 按页面顺序组合起来。
    English: App is the root Vite React component. It only composes the sections from the View folder in page order.
  */
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
