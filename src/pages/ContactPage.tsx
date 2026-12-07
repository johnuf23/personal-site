import './ContactPage.css'
import resumeUrl from '../assets/resume.pdf?url'


export default function ContactPage() {
  return (
    <section className='contact-section'>
    <h1>Email</h1>
        <p>johnuficek@gmail.com</p>
        <p>jficek@bu.edu</p>
    <div></div>
    <h1>Resume & Others</h1>
        <p></p>
        <a href={resumeUrl} target="_blank" rel="noopener noreferrer">Resume</a>
        <p></p>
        <a href="https://github.com/johnuf23" target="_blank">GitHub</a>
        <p></p>
        <a href="https://linkedin.com/in/johnuficek" target="_blank">LinkedIn</a>
    </section>
  )
}

