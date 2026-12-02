import resumeEnglishPdf from '../assets/resumes/Julian_Broniewski_CV_eng.pdf'
import resumePolishPdf from '../assets/resumes/Julian_Broniewski_CV_pl.pdf'

export const site = {
  name: 'Julian Broniewski',
  availability: 'Available for an internship / part-time work',
  year: '2026',
}

export const resumeVersions = [
  {
    language: 'English',
    fileName: 'Julian_Broniewski_CV_eng.pdf',
    href: resumeEnglishPdf,
  },
  {
    language: 'Polski',
    fileName: 'Julian_Broniewski_CV_pl.pdf',
    href: resumePolishPdf,
  },
]

export const contactLinks = [
  {
    label: 'Email',
    href: 'mailto:julian.broniewski@gmail.com',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/julian-broniewski-81137b438',
    external: true,
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Julian9B',
    external: true,
  },
]
