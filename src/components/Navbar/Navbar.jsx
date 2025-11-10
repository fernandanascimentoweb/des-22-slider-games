import React, { useState } from 'react'
import './navbar.css'
import logo from '../../assets/bi_steam.png'
import user from '../../assets/user.png'


const Navbar = () => {

    const [menuOpen, setMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('LOJA');
    
    const toggleMenu = () => setMenuOpen(!menuOpen)

    const handleLinkClick = (link) => {
        setActiveLink(link)
        setMenuOpen(false)
    }



  return (
    <header className='header'>
        <div className={`navbar ${menuOpen ? 'active' : ''}`}> 
            <img src={logo} alt="logo empresa" />
            <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
                <li>
                    <a href="#loja" className={activeLink === 'LOJA' ? 'active' : ''} onClick={() => handleLinkClick('LOJA')} >
                        LOJA
                    </a>
                </li>
                <li>
                    <a href="#biblioteca" className={activeLink === 'BIBLIOTECA' ? 'active' : ''} onClick={() => handleLinkClick('BIBLIOTECA')} >
                        BIBLIOTECA
                    </a>
                </li>
                <li>
                    <a href="#comunidade" className={activeLink === 'COMUNIDADE' ? 'active' : ''} onClick={() => handleLinkClick('COMUNIDADE')} >
                        COMUNIDADE
                    </a>
                </li>
                <li>
                    <a href="#ajuda" className={activeLink === 'AJUDA' ? 'active' : ''} onClick={() => handleLinkClick('AJUDA')} >
                        AJUDA
                    </a>
                </li>
            </ul>
        </div>
        <div className='navbar-icons'>
            <div className='icons'>
                <i class="fa-solid fa-bell sino"></i>
                <i class="fa-solid fa-magnifying-glass"></i>
            </div>
            <div className='canto'>
                <img src={user} alt="" />
                <i class="fa-solid fa-arrow-down"></i>
            </div>
        
        </div>

                    {/* menu mobile */}
        <div className='menu-toggle' onClick={toggleMenu}>
                {menuOpen ? (
                    <i className="fa-solid fa-xmark"></i>
                ) : (
                    <i className="fa-solid fa-bars"></i>
                )}
        </div> 
        
    </header>
  )
}

export default Navbar