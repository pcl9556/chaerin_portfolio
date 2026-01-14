import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border-light)' : 'none',
        transition: 'all 0.3s ease',
        zIndex: 1000,
        padding: '1.5rem 0',
    };

    const containerStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem',
    };

    const logoStyle = {
        fontWeight: 700,
        fontSize: '1.25rem',
        letterSpacing: '-0.02em',
        cursor: 'pointer',
    };

    const linkContainerStyle = {
        display: 'flex',
        gap: '2rem',
    };

    const linkStyle = {
        fontSize: '0.95rem',
        color: 'var(--text-secondary)',
        transition: 'color 0.2s ease',
        cursor: 'pointer',
    };

    const handleNavClick = (id) => {
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(id.toLowerCase());
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            const element = document.getElementById(id.toLowerCase());
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav style={navStyle} className="no-print">
            <div style={containerStyle}>
                <div style={logoStyle} onClick={() => navigate('/')} className="no-print">CHAERIN PORTFOLIO</div>
                <ul style={linkContainerStyle}>
                    {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
                        <li key={item}>
                            <a
                                onClick={() => handleNavClick(item)}
                                style={linkStyle}
                                onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
                                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                            >
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;
