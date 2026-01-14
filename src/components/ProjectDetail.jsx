import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const projectsData = [
    {
        id: 1,
        title: 'POPPOP',
        subtitle: '팝업스토어 예약 & 운영 관리 서비스',
        period: '2025.09.26 ~ 2025.12.12',
        role: 'Full Stack Developer (Manager 기능 전담, DB 설계, 챗봇)',
        tech: ['Spring Boot', 'React', 'MySQL', 'AWS', 'Docker', 'Recharts'],
        deploy: 'https://poppop.shop',
        overview: {
            goal: '기존 팝업스토어 플랫폼과 달리 자체적인 예약시스템이 존재하고, 사용자 행동 데이터를 수집하여 팝업스토어 운영자 계층에 필요한 정보를 전달하는 서비스 개발.',
            target: '팝업스토어 방문자 및 팝업스토어 운영자'
        },
        techStack: [
            { category: 'Backend', items: ['Java 17', 'Spring Boot', 'Spring Security', 'JWT', 'MyBatis', 'REST API 설계'] },
            { category: 'Frontend', items: ['JavaScript(ES6+)', 'React', 'Vite', 'React Router', 'Axios', 'HTML5', 'CSS3'] },
            { category: 'Database', items: ['MySQL'] },
            { category: 'Infra & API', items: ['Docker', 'AWS', 'Swagger', 'Postman'] },
            { category: 'Tools', items: ['MySQL Workbench', 'Git / GitHub', 'SourceTree', 'Figma', 'Notion'] }
        ],
        features: [
            { category: '사용자(User)', items: ['팝업 스토어 정보 조회', '온라인 예약', '리뷰', '관심 목록'] },
            { category: '가맹점(Manager)', items: ['팝업 스토어 등록/관리', '예약 관리', '대시보드(데이터 요약 조회)'] },
            { category: '관리자(Admin)', items: ['통합 관리(계정)', '콘텐츠 관리(승인/반려)', '대시보드'] }
        ],
        contributions: [
            {
                title: 'Manager 기능 전담 및 챗봇 기능 구현',
                image: '/project_images/poppop_dashboard.png',
                imageLabel: 'Manager Dashboard',
                details: [
                    '/manager/mypopup: 팝업 가맹점 관리 및 예약 관리 구현 (OOP 기반의 모듈화 설계)',
                    '/manager/dashboard: KPI(예약 수/사용자 행동 유형 비율 등) 및 Recharts 기반 시각화',
                    '/manager/reservation: 예약 리스트, CSV 다운로드, Print 기능 구현',
                    '예약 목록 UI/UX 구현'
                ]
            },
            {
                title: '데이터 모델링 & DB 설계 (Main DBA Role)',
                image: '/project_images/poppop_architecture.png',
                imageLabel: 'System Architecture',
                details: [
                    'MySQL 스키마 설계 및 관리: 외래키, UNIQUE, ENUM-like 구조 등 데이터 무결성을 위한 제약조건 설계',
                    '성능 최적화: 실행 계획을 고려한 인덱스 구성 (idx_member_role, idx_popup_store_category 등)',
                    '운영을 고려한 스키마 관리: 요구사항 변경에 따른 유연한 ERD 업데이트 및 마이그레이션 관리'
                ]
            },
            {
                title: '서비스 브랜딩 & 시각 자료 제작',
                details: [
                    'POPPOP Manager 페이지 디자인',
                    'POPPOP 포스터/브랜딩 자료 제작 (서비스 톤·매너 통일)',
                    '색상·타이포·브랜딩 가이드 통일'
                ]
            },
            {
                title: '챗봇',
                details: [
                    '챗봇 기반 페이지 이동 기능 개발: 특정 팝업 선택 시 상세 페이지로 이동하여 접근성 향상',
                    'React Router와 상태 관리를 활용해 자연스러운 화면 전환 흐름 구성',
                    '이벤트 기반 인터랙티브 UI 경험 구축'
                ]
            }
        ],
        github: 'https://github.com/POPPOPNull/POPPOP'
    },
    {
        id: 2,
        title: 'T-issue',
        subtitle: '지하철·도보 이용객의 화장실 접근성을 높이기 위한 웹 서비스',
        period: '2025.09 ~ 2025.09.26',
        role: 'Backend Developer (회원 기능, DB 설계)',
        tech: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'JPA'],
        overview: {
            goal: '지하철 혹은 도보 이용 시 불편했던 화장실 이슈들을 개선하여 보다 쾌적하고 편리한 삶을 추구하고자 하는 웹 서비스 개발.',
            target: '지하철 이용객 및 보행자'
        },
        description: '초행길이나 익숙하지 않은 장소에서 화장실을 찾기 어려운 문제를 해결하기 위해, 정확한 화장실 위치 정보와 편의 시설 정보를 제공하는 서비스입니다.',
        problem: '지도나 기존 어플의 정보 부족으로 인해 급한 상황에서 화장실을 찾기 어려움.',
        solution: '정확한 위치 정보 제공 및 사용자 참여형 리뷰/신고 시스템 구축.',
        techStack: [
            { category: 'Backend', items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'Java'] },
            { category: 'Frontend', items: ['Thymeleaf', 'HTML/CSS', 'JavaScript(ES6+)'] },
            { category: 'Database', items: ['MySQL'] },
            { category: 'Tools', items: ['Git', 'GitHub', 'SourceTree', 'MySQL Workbench'] }
        ],
        features: [
            { category: '주요 목표', items: ['빠르고 쉬운 정보 제공으로 이동 편의성 증가', '화장실 정보 접근성 개선을 통해 사회적 만족도 증가'] }
        ],
        contributions: [
            {
                title: '회원 기능 & 인증 담당 (Spring Security + OOP)',
                image: '/project_images/tissue_mypage.png',
                imageLabel: 'My Page & User Settings',
                imageStyle: { maxWidth: '350px' },
                details: [
                    '회원가입 / 로그인 / 로그아웃 전체 흐름 구현',
                    'Spring Security 기반 인증/인가 로직 설계 (비회원 접근 제한, 세션 관리)',
                    '객체 지향 원칙(OOP)을 적용한 회원 도메인 설계 및 계층형 아키텍처(Controller-Service-Repository) 구현',
                    '회원 정보 조회/수정 기능 구현 및 단위 테스트를 통한 기능 검증'
                ]
            },
            {
                title: '데이터 모델링 & DB 설계 (Main DBA Role)',
                image: '/project_images/tissue_architecture.png',
                imageLabel: 'System Architecture',
                imageStyle: { maxWidth: '600px' },
                details: [
                    'MySQL 스키마 전담 설계: 회원, 화장실, 리뷰, 신고, 벌점 등 전체 테이블 구조 설계',
                    '데이터 무결성 확보: 정규화 원칙 준수 및 FK, UNIQUE 제약조건의 전략적 활용',
                    '성능 고려: 조회 패턴을 분석한 인덱스 설계 및 쿼리 최적화',
                    '협업 중심의 DB 관리: 팀원들의 개발 편의성을 위한 ERD 현행화 및 변경 사항 관리'
                ]
            },
            {
                title: '위치 기반 정보 제공 서비스 (Main Service)',
                image: '/project_images/tissue_main.png',
                imageLabel: 'Main Map Service',
                imageStyle: { maxWidth: '350px' },
                details: [
                    'Kakao Map API 연동을 통한 실시간 지도 및 마커 렌더링',
                    '사용자 위치 기반 주변 화장실 정보 제공',
                    '직관적인 UI를 통한 화장실 상세 정보 확인 편의성 증대'
                ]
            }
        ],
        github: 'https://github.com/Project-Nu11/t-issue' // Keeping existing link or placeholder if unknown
    }
];

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = projectsData.find(p => p.id === parseInt(id));

    if (!project) {
        return <div className="container section">Project not found</div>;
    }

    const containerStyle = {
        paddingTop: '120px',
        paddingBottom: '6rem',
        maxWidth: '900px',
        margin: '0 auto',
    };

    const headerStyle = {
        marginBottom: '3rem',
        borderBottom: '1px solid var(--border-light)',
        paddingBottom: '2rem',
    };

    const titleStyle = {
        fontSize: '2.5rem',
        fontWeight: 800,
        marginBottom: '0.5rem',
        color: 'var(--text-primary)',
    };

    const subtitleStyle = {
        fontSize: '1.2rem',
        color: 'var(--text-secondary)',
        marginBottom: '1rem',
        fontWeight: 500,
    };

    const metaStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        marginBottom: '1.5rem',
        color: 'var(--text-tertiary)',
        fontSize: '0.95rem',
    };

    const tagContainerStyle = {
        display: 'flex',
        gap: '0.5rem',
        flexWrap: 'wrap',
        marginTop: '1rem',
    };

    const tagStyle = {
        padding: '0.4rem 1rem',
        backgroundColor: 'var(--bg-secondary)',
        color: 'var(--text-secondary)',
        fontSize: '0.9rem',
        borderRadius: '4px',
        border: '1px solid var(--border-light)',
    };

    const sectionTitleStyle = {
        fontSize: '1.4rem',
        fontWeight: 700,
        marginTop: '3.5rem',
        marginBottom: '1.5rem',
        color: 'var(--text-primary)',
        borderLeft: '4px solid var(--text-primary)',
        paddingLeft: '1rem',
    };

    const subSectionTitleStyle = {
        fontSize: '1.1rem',
        fontWeight: 600,
        marginTop: '2rem',
        marginBottom: '0.8rem',
        color: 'var(--text-primary)',
    };

    const textStyle = {
        fontSize: '1.05rem',
        lineHeight: 1.7,
        color: 'var(--text-secondary)',
        marginBottom: '1rem',
        wordBreak: 'keep-all',
    };

    const listStyle = {
        listStyle: 'disc',
        paddingLeft: '1.5rem',
        color: 'var(--text-secondary)',
        lineHeight: 1.7,
        marginBottom: '1.5rem',
    };

    const linkStyle = {
        display: 'inline-block',
        marginTop: '3rem',
        padding: '0.8rem 2rem',
        backgroundColor: 'var(--text-primary)',
        color: 'var(--bg-primary)',
        borderRadius: '4px',
        fontWeight: 500,
        textDecoration: 'none',
    };

    const backButtonStyle = {
        marginBottom: '2rem',
        color: 'var(--text-secondary)',
        cursor: 'pointer',
        fontSize: '0.9rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
    };

    const cardStyle = {
        backgroundColor: 'var(--bg-secondary)',
        padding: '1.5rem',
        borderRadius: '8px',
        border: '1px solid var(--border-light)',
        marginBottom: '1.5rem',
    };

    return (
        <div className="container" style={containerStyle}>
            <div onClick={() => navigate('/')} style={backButtonStyle} className="no-print">
                &larr; Back to Home
            </div>

            <div style={headerStyle}>
                <h1 style={titleStyle}>{project.title}</h1>
                <div style={subtitleStyle}>{project.subtitle}</div>
                <div style={metaStyle}>
                    <span><strong>Period:</strong> {project.period || 'N/A'}</span>
                    <span><strong>Role:</strong> {project.role}</span>
                </div>
                <div style={tagContainerStyle}>
                    {project.tech.map(t => (
                        <span key={t} style={tagStyle}>{t}</span>
                    ))}
                </div>
                {project.deploy && (
                    <a href={project.deploy} target="_blank" rel="noopener noreferrer" style={{ ...linkStyle, marginTop: '1.5rem', display: 'inline-block', backgroundColor: 'var(--text-primary)', color: 'white', padding: '0.6rem 1.2rem', fontSize: '0.9rem' }} className="no-print">
                        🚀 Visit Service
                    </a>
                )}
            </div>

            <div>
                {project.overview && (
                    <>
                        <h2 style={sectionTitleStyle}>Project Overview</h2>
                        <div style={cardStyle}>
                            <p style={textStyle}><strong>Goal:</strong> {project.overview.goal}</p>
                            <p style={textStyle}><strong>Target:</strong> {project.overview.target}</p>
                        </div>
                    </>
                )}

                {project.description && !project.overview && (
                    <p style={textStyle}>{project.description}</p>
                )}

                {project.techStack && (
                    <>
                        <h2 style={sectionTitleStyle}>Tech Stack</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                            {project.techStack.map((stack, idx) => (
                                <div key={idx} style={{ ...cardStyle, marginBottom: 0 }}>
                                    <h3 style={{ ...subSectionTitleStyle, marginTop: 0, fontSize: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
                                        {stack.category}
                                    </h3>
                                    <ul style={{ ...listStyle, marginBottom: 0, paddingLeft: '1.2rem' }}>
                                        {stack.items.map((item, i) => (
                                            <li key={i} style={{ fontSize: '0.9rem', marginBottom: '0.2rem' }}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {project.features && (
                    <>
                        <h2 style={sectionTitleStyle}>Key Features</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                            {project.features.map((featureGroup, idx) => (
                                <div key={idx} style={cardStyle}>
                                    <h3 style={{ ...subSectionTitleStyle, marginTop: 0 }}>{featureGroup.category}</h3>
                                    <ul style={{ ...listStyle, marginBottom: 0 }}>
                                        {featureGroup.items.map((item, i) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {project.contributions && (
                    <>
                        <h2 style={sectionTitleStyle}>My Contributions</h2>
                        {project.contributions.map((contrib, idx) => (
                            <div key={idx} style={{ marginBottom: '2rem' }}>
                                <h3 style={subSectionTitleStyle}>✔ {contrib.title}</h3>
                                <ul style={listStyle}>
                                    {contrib.details.map((detail, i) => (
                                        <li key={i}>{detail}</li>
                                    ))}
                                </ul>
                                {contrib.image && (
                                    <div style={{ marginTop: '1.5rem' }}>
                                        {contrib.imageLabel && (
                                            <p style={{
                                                fontWeight: 600,
                                                marginBottom: '0.5rem',
                                                color: 'var(--text-primary)',
                                                fontSize: '1rem'
                                            }}>
                                                {contrib.imageLabel}
                                            </p>
                                        )}
                                        <div style={{
                                            borderRadius: '8px',
                                            overflow: 'hidden',
                                            border: '1px solid var(--border-light)',
                                            width: contrib.imageStyle?.maxWidth || '100%', // Default to full width if no style provided
                                            margin: contrib.imageStyle ? '0 0' : '0' // Align left effectively
                                        }}>
                                            <img
                                                src={contrib.image}
                                                alt={contrib.title}
                                                style={{ width: '100%', height: 'auto', display: 'block' }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </>
                )}

                {/* Fallback for T-issue or other projects with old structure */}
                {project.problem && (
                    <>
                        <h2 style={sectionTitleStyle}>Problem</h2>
                        <p style={textStyle}>{project.problem}</p>
                    </>
                )}
                {project.solution && (
                    <>
                        <h2 style={sectionTitleStyle}>Solution</h2>
                        <p style={textStyle}>{project.solution}</p>
                    </>
                )}

                <a href={project.github} target="_blank" rel="noopener noreferrer" style={linkStyle}>
                    View on GitHub
                </a>
            </div>
        </div>
    );
};

export default ProjectDetail;
