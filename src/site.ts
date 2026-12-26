/**
 * The only file to edit before going live. Leave a value empty and the page shows
 * its [ADD_…] marker as plain text, so a missing link is easy to spot and never broken.
 */
export const LINKS: { label: string; href: string; text: string; missing: string }[] = [
  { label: 'GitHub', href: 'https://github.com/Shivam-Vermaaa', text: '', missing: '[ADD_GITHUB_URL]' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shivam0210/', text: '', missing: '[ADD_LINKEDIN_URL]' },
  { label: 'Email', href: 'mailto:shivam.verma.careers@gmail.com', text: '', missing: '[ADD_EMAIL]' },
  { label: 'Resume', href: '/resume.pdf', text: '', missing: '[ADD_RESUME_FILE]' }, // the PDF is public/resume.pdf
];
