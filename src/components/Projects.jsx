import React from 'react';
import { useNavigate } from 'react-router-dom';

const projectsData = [
    {
        id: 1,
        title: 'POPPOP',
        role: 'Full Stack Developer',
        tech: ['Spring Boot', 'React', 'MySQL', 'AWS'],
        description: '팝업스토어 예약 & 운영 관리 서비스 (Team Project)',
    },
    {
        id: 2,
        title: 'T-issue',
        role: 'Backend Developer',
        tech: ['Spring Boot', 'Spring Security', 'MySQL'],
        description: '지하철·도보 이용객의 화장실 접근성을 높이기 위한 웹 서비스 (Team Project)',
    }
];

const Projects = () => {
    const navigate = useNavigate();

    const sectionStyle = {
        padding: '6rem 0',
        backgroundColor: 'transparent', // Inherit body bg (#f4f4f5)
    };

    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
        marginTop: '3rem',
    };

    const cardStyle = {
        backgroundColor: 'var(--bg-secondary)', // White cards
        border: '1px solid var(--border-light)',
        borderRadius: '8px',
        padding: '2rem',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
    };

    const tagStyle = {
        display: 'inline-block',
        padding: '0.25rem 0.75rem',
        backgroundColor: 'var(--bg-primary)', // Gray bg for tags inside white card
        color: 'var(--text-secondary)',
        fontSize: '0.8rem',
        borderRadius: '4px',
        marginRight: '0.5rem',
        marginTop: '1rem',
    };

    return (
        <section id="projects" className="container" style={sectionStyle}>
            <h2 style={{ fontSize: '2rem', fontWeight: 700 }}>Projects</h2>
            <div style={gridStyle}>
                {projectsData.map((project) => (
                    <div
                        key={project.id}
                        style={cardStyle}
                        onClick={() => navigate(`/project/${project.id}`)}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{project.title}</h3>
                            <span style={{ fontSize: '0.9rem', color: 'var(--text-tertiary)' }}>{project.role}</span>
                        </div>

                        <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '0.95rem', wordBreak: 'keep-all' }}>
                            {project.description}
                        </p>

                        <div>
                            {project.tech.map(t => (
                                <span key={t} style={tagStyle}>{t}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
