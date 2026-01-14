import React from 'react';

const Growth = () => {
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

    return (
        <section className="container" style={sectionStyle}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                <div>
                    <h3 style={{ ...titleStyle, fontSize: '1.5rem', marginBottom: '1.5rem' }}>✏️ Learning & Interest</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {[
                            'OOP(객체 지향 프로그래밍) 원칙 준수 및 리팩토링을 통한 유지보수성 향상',
                            'TDD(테스트 주도 개발) 학습 및 단위 테스트 작성을 통한 코드 안정성 확보',
                            'Linux/Unix 환경 및 데몬(Daemon) 프로세스 동작 원리에 대한 이해',
                            'Spring Security와 JWT를 활용한 안전한 인증 및 인가 메커니즘 심층 분석',
                            'MySQL 쿼리 최적화 및 대규모 트래픽을 고려한 데이터 모델링',
                            'Docker와 CI/CD를 활용한 배포 자동화 및 운영 환경 구축',
                            '명확한 문서화 및 커뮤니케이션 역량을 통한 효율적인 팀 협업'
                        ].map((item, index) => (
                            <li key={index} style={{ marginBottom: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.95rem', display: 'flex', alignItems: 'start' }}>
                                <span style={{ marginRight: '0.5rem', color: 'var(--text-primary)' }}>•</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h3 style={{ ...titleStyle, fontSize: '1.5rem', marginBottom: '1.5rem' }}>💡 성장을 위한 학습 원칙</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {[
                            { title: '견고한 시스템을 위한 기본기', desc: "Linux 환경에 대한 이해와 OOP 원칙을 기반으로, 오랫동안 안정적으로 동작하는 유지보수 가능한 코드를 작성하는 데 집중합니다." },
                            { title: '확장성 기반 설계 지향', desc: "'단순히 작동하는 코드'가 아닌, 시스템의 미래 확장성을 고려한 아키텍처 및 데이터 모델링(DBMS) 능력을 지속적으로 강화합니다." },
                            { title: '실무 중심의 문제 해결', desc: "습득한 이론(TDD, 리팩토링 등)을 실제 프로젝트에 적용하며, 운영 리스크를 최소화하고 안정성을 확보하는 개발자가 되고자 합니다." }
                        ].map((item, index) => (
                            <div key={index}>
                                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{item.title}</h4>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, wordBreak: 'keep-all' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Growth;
