import React from 'react';

const About = () => {
    const sectionStyle = {
        padding: '6rem 0',
        backgroundColor: 'transparent', // Inherit body bg
    };

    const titleStyle = {
        fontSize: '2rem',
        fontWeight: 700,
        marginBottom: '3rem',
        color: 'var(--text-primary)',
    };

    const introStyle = {
        fontSize: '1.1rem',
        lineHeight: 1.7,
        color: 'var(--text-secondary)',
        marginBottom: '4rem',
        maxWidth: '800px',
        wordBreak: 'keep-all',
    };

    const gridStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
    };

    const cardStyle = {
        backgroundColor: 'var(--bg-secondary)',
        padding: '2rem',
        borderRadius: '8px',
        border: '1px solid var(--border-light)',
        height: '100%',
    };

    const cardTitleStyle = {
        fontSize: '1.25rem',
        fontWeight: 700,
        marginBottom: '1rem',
        color: 'var(--text-primary)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
    };

    const cardTextStyle = {
        fontSize: '1rem',
        lineHeight: 1.6,
        color: 'var(--text-secondary)',
        wordBreak: 'keep-all',
    };

    const highlightStyle = {
        color: 'var(--text-primary)',
        fontWeight: 600,
    };

    return (
        <section id="about" className="container" style={sectionStyle}>
            <h2 style={titleStyle}>About Me</h2>

            <p style={introStyle}>
                저는 <span style={highlightStyle}>사용자 경험(UX) 최적화</span>와 <span style={highlightStyle}>시스템의 안정적인 확장성</span>을 모두 책임지는 개발자입니다.
            </p>

            <div style={gridStyle}>
                <div style={cardStyle}>
                    <h3 style={cardTitleStyle}>⚙️ Backend</h3>
                    <p style={cardTextStyle}>
                        <span style={highlightStyle}>Java 17</span>과 <span style={highlightStyle}>Spring Boot</span> 기반으로 <span style={highlightStyle}>레이어드 아키텍처</span>를 설계하고,
                        <span style={highlightStyle}>Spring Security</span>와 <span style={highlightStyle}>JWT</span>를 활용하여 보안적인 인증 시스템을 구축했습니다.
                        RESTful 원칙을 지킨 API 설계와 MyBatis를 통한 DB 트랜잭션 최적화에 집중하여 시스템의 내구성과 효율성을 확보했습니다.
                    </p>
                </div>

                <div style={cardStyle}>
                    <h3 style={cardTitleStyle}>✨ Frontend</h3>
                    <p style={cardTextStyle}>
                        <span style={highlightStyle}>React</span>와 <span style={highlightStyle}>Vite</span> 환경에서 재사용성 높은 컴포넌트를 설계하고,
                        비동기 통신을 처리하며 사용자의 <span style={highlightStyle}>체감 성능</span>을 개선하는 데 주력합니다.
                    </p>
                </div>

                <div style={cardStyle}>
                    <h3 style={cardTitleStyle}>☁️ Infra</h3>
                    <p style={cardTextStyle}>
                        단순 코딩을 넘어, <span style={highlightStyle}>Docker</span>로 개발 환경을 표준화하고 <span style={highlightStyle}>AWS</span> 서비스(S3/CloudFront)를 활용한
                        서버리스 배포 파이프라인을 직접 구축했습니다. 이는 개발부터 배포, 운영까지 전 과정을 이해하고 시스템 전체의 책임을 질 수 있는
                        <span style={highlightStyle}>DevOps 마인드셋</span>을 의미합니다.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
