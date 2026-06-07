export function ArrowIcon() {
  /*
    中文: ArrowIcon 渲染 CTA 按钮里的箭头 SVG，通过 currentColor 自动继承按钮颜色。
    English: ArrowIcon renders the arrow SVG inside the CTA and inherits the button color through currentColor.
  */
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <path d="M1 11L11 1M11 1H4M11 1V8" />
    </svg>
  )
}

export function MailIcon() {
  /*
    中文: MailIcon 渲染邮箱链接图标，只负责展示，不处理点击逻辑。
    English: MailIcon renders the email link icon. It is visual-only and does not handle click logic.
  */
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="1" y="3" width="12" height="9" rx="1" />
      <path d="M1 4l6 4.5L13 4" />
    </svg>
  )
}

export function LinkedInIcon() {
  /*
    中文: LinkedInIcon 渲染 LinkedIn 链接图标，保持和其它图标一致的线宽和尺寸。
    English: LinkedInIcon renders the LinkedIn icon with the same stroke width and size as the other icons.
  */
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="1" y="1" width="12" height="12" rx="2" />
      <path d="M4 6.5V10M4 4.5V4.6M7 10V8c0-1 .5-1.5 1.5-1.5S10 7 10 8v2M7 6.5V10" />
    </svg>
  )
}

export function PhoneIcon() {
  /*
    中文: PhoneIcon 渲染电话链接图标，用于联系区块里的 tel 链接。
    English: PhoneIcon renders the phone icon used by the tel link in the contact section.
  */
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M2 2.5C2 8.5 5.5 12 11.5 12l.5-3-2.5-1-1 1.5C7 9 5 7 4.5 5.5L6 4.5 5 2H2z" />
    </svg>
  )
}
