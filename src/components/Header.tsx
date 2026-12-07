import { Link } from 'react-router-dom'


export default function Header(){
    return(
        <>
            <Link className="logo" to='/' aria-label='Home'>
                <img src="/icons/logo.png" alt="Logo" />
            </Link>
            <header id="top">
                <h1>John Ficek</h1>
                <nav>
                    <Link to="/" className="nav-button">Home</Link>
                    <Link to="/contact" className="contact-button">Contact</Link>
                </nav>
            </header>
        </>
    )
}