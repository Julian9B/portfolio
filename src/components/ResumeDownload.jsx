import { resumeVersions } from '../data/site.js'
import './ResumeDownload.css'

export default function ResumeDownload({ footer = false }) {
  return (
    <details className={`resume-dropdown${footer ? ' resume-dropdown-footer' : ''}`}>
      <summary className={footer ? undefined : 'header-resume'}>
        <span>{footer ? 'Résumé PDF' : 'Resume'}</span>
        <span aria-hidden="true">↓</span>
      </summary>
      <div className="resume-options" aria-label="Choose a resume language">
        {resumeVersions.map(({ language, fileName, href }) => (
          <a key={fileName} href={href} download={fileName}>
            {language}
          </a>
        ))}
      </div>
    </details>
  )
}
