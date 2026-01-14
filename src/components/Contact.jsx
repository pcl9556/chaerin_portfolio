import React from 'react';

const Contact = () => {
    const sectionStyle = {
        padding: '6rem 0',
        backgroundColor: 'transparent', // Inherit body bg
        textAlign: 'center',
    };

    const containerStyle = {
        maxWidth: '600px',
        margin: '0 auto',
    };

    const titleStyle = {
        fontSize: '2rem',
        fontWeight: 700,
        marginBottom: '1.5rem',
    };

    const textStyle = {
        color: 'var(--text-secondary)',
        fontSize: '1.1rem',
        marginBottom: '3rem',
        lineHeight: 1.6,
        wordBreak: 'keep-all',
    };

    const buttonStyle = {
        display: 'inline-block',
        backgroundColor: 'var(--text-primary)',
        color: 'var(--bg-primary)',
        padding: '1rem 3rem',
        borderRadius: '4px',
        fontWeight: 500,
        fontSize: '1.1rem',
        transition: 'opacity 0.2s',
        marginRight: '1rem',
    };

    const outlineButtonStyle = {
        display: 'inline-block',
        backgroundColor: 'transparent',
        color: 'var(--text-primary)',
        border: '1px solid var(--text-primary)',
        padding: '1rem 3rem',
        borderRadius: '4px',
        fontWeight: 500,
        fontSize: '1.1rem',
        transition: 'background-color 0.2s',
    };

    return (
        <section id="contact" style={sectionStyle}>
            <div className="container" style={containerStyle}>
                <h2 style={titleStyle}>Contact</h2>
                <p style={textStyle}>
                    새로운 기술을 배우고 적용하는 것을 즐기며,<br />
                    함께 성장할 수 있는 기회를 찾고 있습니다.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
                    <a href="mailto:pcl9556@naver.com" style={buttonStyle}>
                        Send Email
                    </a>
                    <a href="https://github.com/pcl9556" target="_blank" rel="noopener noreferrer" style={outlineButtonStyle}>
                        GitHub
                    </a>
                </div>

                <div style={{ marginTop: '4rem', color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>
                    <p>&copy; {new Date().getFullYear()} Chaerin Park. All rights reserved.</p>
                </div>
            </div>
        </section>
    );
};

export default Contact;
