import React from 'react';

const skillsData = [
    {
        category: 'Backend',
        items: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'MyBatis', 'REST API']
    },
    {
        category: 'Frontend',
        items: ['JavaScript (ES6+)', 'React', 'HTML5/CSS3']
    },
    {
        category: 'Database & Infra',
        items: ['MySQL', 'Docker', 'AWS (S3/CloudFront)', 'Swagger', 'Postman']
    },
    {
        category: 'Tools',
        items: ['IntelliJ IDEA', 'VS Code', 'Git', 'SourceTree', 'Figma', 'Notion', 'MySQL Workbench']
    }
];

const Skills = () => {
    const sectionStyle = {
        padding: '6rem 0',
        backgroundColor: 'transparent', // Inherit body bg
    };

    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem', // Reduced gap slightly
        marginTop: '3rem',
    };

    const cardStyle = {
        backgroundColor: 'var(--bg-secondary)', // White card
        border: '1px solid var(--border-light)',
        borderRadius: '8px',
        padding: '2rem',
        height: '100%',
    };

    const categoryTitleStyle = {
        fontSize: '1.1rem',
        fontWeight: 700,
        marginBottom: '1.5rem',
        paddingBottom: '0.5rem',
        borderBottom: '1px solid var(--border-light)',
        display: 'block', // Changed to block
    };

    const listStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.8rem',
    };

    const itemStyle = {
        color: 'var(--text-secondary)',
        fontSize: '1rem',
        display: 'flex',
        alignItems: 'center',
    };

    const bulletStyle = {
        width: '6px',
        height: '6px',
        backgroundColor: 'var(--border-medium)',
        borderRadius: '50%',
        marginRight: '1rem',
    };

    return (
        <section id="skills" className="container" style={sectionStyle}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Tech Stack</h2>
            <div style={gridStyle}>
                {skillsData.map((group) => (
                    <div key={group.category} style={cardStyle}>
                        <h3 style={categoryTitleStyle}>{group.category}</h3>
                        <ul style={listStyle}>
                            {group.items.map((skill) => (
                                <li key={skill} style={itemStyle}>
                                    <span style={bulletStyle}></span>
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
