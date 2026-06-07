import { LinkedInIcon, MailIcon, PhoneIcon } from './Icons.jsx'
import './Contact.scss'

export default function Contact() {
  /*
    中文: Contact 渲染联系区域，包含邮箱、LinkedIn 和电话三个可点击链接。
    English: Contact renders the contact area with clickable email, LinkedIn, and phone links.
  */
  return (
    <section id="contact">
      <p className="contact-big">
        LET&apos;S
        <br />
        <span>WORK.</span>
      </p>
      <p className="contact-copy">
        Open to senior/mid-level software engineering roles. Based in Chicago, IL - greencard holder.
      </p>
      <div className="contact-links">
        <a href="mailto:pintaigao@gmail.com" className="contact-link">
          <MailIcon />
          pintaigao@gmail.com
        </a>
        <a href="https://linkedin.com/in/pintaigao" target="_blank" rel="noreferrer" className="contact-link">
          <LinkedInIcon />
          linkedin.com/in/pintaigao
        </a>
        <a href="tel:2018443982" className="contact-link">
          <PhoneIcon />
          201-844-3982
        </a>
      </div>
    </section>
  )
}
