import resumeUrl from '../assets/resume.pdf?url'
import { Link } from 'react-router-dom'

export default function SideBar(){
    return(
        <>
        <aside>
            <h2>Quick Links</h2>
            <ul>
                <li><a href={resumeUrl} target="_blank" rel="noopener noreferrer">Resume</a></li>
                <li><a href="https://github.com/johnuf23" target="_blank">GitHub</a></li>
                <li><a href="https://linkedin.com/in/johnuficek" target="_blank">LinkedIn</a></li>
            </ul>
            <p></p>
            <h2>Games</h2>
            <ul>
                <li><a href="https://mangorang.itch.io/make-this-jumpshot-or-the-world-explodes" target="_blank">Make This Jumpshot or the World Explodes</a></li>
            </ul>
            <p></p>
            <h2>Photos</h2>
                <nav><Link to='/photography-portfolio'>Portfolio</Link></nav>
        </aside>
        </>
    )
}