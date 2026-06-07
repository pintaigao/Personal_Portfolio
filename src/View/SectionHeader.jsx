import './SectionHeader.scss'

export default function SectionHeader({ number, title }) {
  /*
    中文: SectionHeader 统一渲染每个 section 的编号、标题和分割线，避免每个 View 重复同一段 JSX。
    English: SectionHeader renders the shared section number, title, and divider line so each View does not repeat the same JSX.
  */
  return (
    <div className="section-header">
      <span className="section-num">{number}</span>
      <h2 className="section-title">{title}</h2>
      <div className="section-line" />
    </div>
  )
}
