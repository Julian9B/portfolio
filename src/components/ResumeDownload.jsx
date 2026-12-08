import { copyText, resumeVersions } from '../content.js'
import './ResumeDownload.css'

export default function ResumeDownload({ footer = false }) {
  return (
    <details className={`resume-dropdown${footer ? ' resume-dropdown-footer' : ''}`}>
      <summary className={footer ? undefined : 'header-resume'}>
        <span>{footer ? copyText.resume.footerLabel : copyText.resume.headerLabel}</span>
        <span aria-hidden="true">↓</span>
      </summary>
      <div className="resume-options" aria-label={copyText.resume.languageChoiceLabel}>
        {resumeVersions.map(({ language, fileName, href }) => (
          <a key={fileName} href={href} download={fileName}>
            {language}
          </a>
        ))}
      </div>
    </details>
  )
}
