
import React from 'react';

const Hero = () => {
    const sectionStyle = {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '80px', // Offset for fixed nav
        position: 'relative', // Needed for absolute positioning of scroll indicator
    };

    const contentStyle = {
        flex: 1,
        paddingRight: '4rem',
    };

    const titleStyle = {
        fontSize: '2.5rem', // Reduced from 3.5rem
        fontWeight: 800,
        lineHeight: 1.2,
        marginBottom: '1.5rem',
        letterSpacing: '-0.02em',
        color: 'var(--text-primary)',
        wordBreak: 'keep-all',
    };

    const subtitleStyle = {
        fontSize: '1.15rem',
        color: 'var(--text-secondary)',
        marginBottom: '2.5rem',
        maxWidth: '600px',
        lineHeight: 1.7,
        wordBreak: 'keep-all',
    };

    const buttonGroupStyle = {
        display: 'flex',
        gap: '1rem',
    };

    const primaryButtonStyle = {
        backgroundColor: 'var(--text-primary)',
        color: 'var(--bg-primary)',
        padding: '0.8rem 2rem',
        borderRadius: '4px',
        fontWeight: 500,
        fontSize: '1rem',
        transition: 'opacity 0.2s',
    };

    const secondaryButtonStyle = {
        backgroundColor: 'transparent',
        color: 'var(--text-primary)',
        border: '1px solid var(--border-medium)',
        padding: '0.8rem 2rem',
        borderRadius: '4px',
        fontWeight: 500,
        fontSize: '1rem',
        transition: 'background-color 0.2s',
    };

    const visualStyle = {
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    };

    const terminalStyle = {
        width: '100%',
        maxWidth: '500px',
        backgroundColor: '#ffffff', // White background for soft light theme
        border: '1px solid var(--border-light)',
        borderRadius: '8px',
        padding: '1.5rem',
        boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
        fontFamily: 'monospace',
        fontSize: '0.9rem',
        color: 'var(--text-secondary)',
    };

    const codeLineStyle = {
        marginBottom: '0.5rem',
        display: 'block',
    };

    const scrollIndicatorStyle = {
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        color: 'var(--text-tertiary)',
        fontSize: '0.9rem',
        cursor: 'pointer',
        animation: 'bounce 2s infinite',
    };

    return (
        <section className="container" style={sectionStyle}>
            <style>
                {`
                    @keyframes bounce {
                        0%, 20%, 50%, 80%, 100% { transform: translateY(0) translateX(-50%); }
                        40% { transform: translateY(-10px) translateX(-50%); }
                        60% { transform: translateY(-5px) translateX(-50%); }
                    }
                `}
            </style>
            <div style={contentStyle}>
                <h1 style={titleStyle}>
                    박채린 | Web Developer
                </h1>
                <p style={subtitleStyle}>
                    Java & Spring Boot 기반의 견고한 백엔드와 React 기반의 유연한 프론트엔드를 함께 다룹니다.
                    단순히 작동하는 코드가 아닌, 시스템의 전체적인 책임과 운영 편의성을 고려한 웹 서비스를 만듭니다.
                </p>
                <div style={buttonGroupStyle}>
                    <button
                        style={primaryButtonStyle}
                        onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                    >
                        View Projects
                    </button>
                    <a
                        href="/resume.pdf"
                        download="박채린_이력서.pdf"
                        style={{ ...secondaryButtonStyle, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <span>Resume</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                    </a>
                </div>

                <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1.5rem' }}>
                    <a href="https://github.com/pcl9556" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                        </svg>
                    </a>
                    <a href="mailto:pcl9556@naver.com" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }} onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                            <polyline points="22,6 12,13 2,6"></polyline>
                        </svg>
                    </a>
                </div>
            </div>

            <div style={visualStyle}>
                <div style={terminalStyle}>
                    <div style={{ display: 'flex', gap: '6px', marginBottom: '1rem' }}>
                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#e5e7eb' }}></div>
                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#e5e7eb' }}></div>
                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#e5e7eb' }}></div>
                    </div>
                    <code style={{ display: 'block' }}>
                        <span style={codeLineStyle}>&gt; const developer = &#123;</span>
                        <span style={{ ...codeLineStyle, paddingLeft: '1.5rem' }}>name: "Chaerin Park",</span>
                        <span style={{ ...codeLineStyle, paddingLeft: '1.5rem' }}>role: "Full Stack Developer",</span>
                        <span style={{ ...codeLineStyle, paddingLeft: '1.5rem' }}>stack: ["Spring Boot", "React", "AWS"],</span>
                        <span style={{ ...codeLineStyle, paddingLeft: '1.5rem' }}>focus: "Reliability & UX"</span>
                        <span style={codeLineStyle}>&#125;;</span>
                        <span style={codeLineStyle}>&gt; developer.build();</span>
                        <span style={{ ...codeLineStyle, color: 'var(--text-primary)' }}>&gt; Ready to serve.</span>
                    </code>
                </div>
            </div>

            <div
                style={scrollIndicatorStyle}
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            >
                <span>Scroll Down</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 13l5 5 5-5M7 6l5 5 5-5" />
                </svg>
            </div>
        </section>
    );
};

export default Hero;
