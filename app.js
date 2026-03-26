/* ════════════════════════════════════════
   Design Word App - Core Logic
════════════════════════════════════════ */

// Tag Colors
const TC = {
    '핵심': ['#E9E7FE', '#534AB7'], '문서': ['#E1F5EE', '#085041'], '로고': ['#FBEAF0', '#993556'],
    '색상': ['#FAEEDA', '#633806'], '전략': ['#FFF7ED', '#78350F'], '언어': ['#FBEAF0', '#72243E'],
    '기초': ['#E9E7FE', '#534AB7'], '레이아웃': ['#E1F5EE', '#085041'], '인쇄기술': ['#FAEEDA', '#BA7517'],
    '타이포': ['#FBEAF0', '#993556'], '구성': ['#E9E7FE', '#3C3489'], '원칙': ['#E9E7FE', '#534AB7'],
    '아이콘': ['#E1F5EE', '#085041'], '접근성': ['#FBEAF0', '#993556'], '인터랙션': ['#FAEEDA', '#BA7517'],
    '심리법칙': ['#FAEEDA', '#633806'], '게슈탈트': ['#E1F5EE', '#085041'], '휴리스틱': ['#FBEAF0', '#72243E'],
    'UX기초': ['#E1F5EE', '#085041'], '설계': ['#E9E7FE', '#534AB7'], '시스템': ['#E9E7FE', '#534AB7'],
    '모달': ['#FBEAF0', '#72243E'], '피드백': ['#FAEEDA', '#633806'], '컴포넌트': ['#E9E7FE', '#3C3489'],
    '네비게이션': ['#E1F5EE', '#085041'], '입력': ['#FBEAF0', '#993556'], '윤리': ['#FAEEDA', '#BA7517'],
    '동기와 정서': ['#FFF7ED', '#92400E'], '사회심리': ['#ECFDF5', '#065F46'], '인지심리': ['#EFF6FF', '#1E40AF'],
    '학습심리': ['#F0FDF4', '#14532D'], '브랜드기초': ['#FCE7F3', '#BE185D'], '소재': ['#F0FDF4', '#14532D'],
    '마감': ['#FAEEDA', '#633806'], '구조': ['#E6F1FB', '#1E40AF'], '제조': ['#FBEAF0', '#72243E'],
    '인쇄': ['#FAEEDA', '#BA7517'], '후가공': ['#FFF7ED', '#78350F'], '인쇄마감': ['#FAEEDA', '#633806'],
    '색상시스템': ['#E1F5EE', '#085041'], '편집기초': ['#E9E7FE', '#534AB7'], '기술': ['#E0F2FE', '#0369A1'],
    '스타일': ['#FCE7F3', '#BE185D'], '기획': ['#FAEEDA', '#BA7517'], '방법론': ['#FAEEDA', '#633806'],
    '애자일': ['#FAEEDA', '#BA7517'], '프로세스': ['#E9E7FE', '#534AB7'], '리서치': ['#FBEAF0', '#993556'],
    '웹기술': ['#FBEAF0', '#993556'], '데이터': ['#E1F5EE', '#085041'], '인프라': ['#FAEEDA', '#633806'],
    '보안': ['#FBEAF0', '#72243E'], '지표': ['#E1F5EE', '#085041'], '마케팅': ['#F1EFE8', '#444441'],
    '분석': ['#E9E7FE', '#534AB7'], '공간': ['#FAEEDA', '#BA7517'], '조명': ['#FBEAF0', '#993556'],
    '사인': ['#E1F5EE', '#085041'], '디스플레이': ['#FAEEDA', '#633806'], '체험': ['#FBEAF0', '#72243E'],
    '브랜딩': ['#E9E7FE', '#534AB7'], '실루엣': ['#FBEAF0', '#993556'], '제작': ['#FAEEDA', '#633806'],
    '색채': ['#E9E7FE', '#534AB7'], '도자': ['#FAEEDA', '#633806'], '섬유': ['#FBEAF0', '#993556'], '유리': ['#E1F5EE', '#085041']
};

const CATS = {
    visual: {
        name: '시각·그래픽 디자인', color: '#534AB7', light: '#AFA9EC', bg: '#E9E7FE', icon: '🎨', subs: [
            {
                id: 'brand', name: '브랜드 디자인', short: '브랜드', words: [
                    { eng: 'Brand Identity', kor: '브랜드 아이덴티티', tag: '핵심', desc: '기업이나 제품의 고유한 이미지와 개성을 시각적으로 통일해 표현한 것이에요.' },
                    { eng: 'Logo', kor: '로고', tag: '핵심', desc: '기업이나 브랜드를 대표하는 고유한 심벌이나 글자 조합의 시각 마크예요.' },
                    { eng: 'Wordmark', kor: '워드마크', tag: '로고', desc: '도형 없이 브랜드 이름 자체를 특별한 글자체로 디자인한 로고 형태예요.' },
                    { eng: 'Symbol Mark', kor: '심벌마크', tag: '로고', desc: '글자 없이 도형이나 그림으로만 구성된 브랜드 대표 아이콘이에요.' },
                    { eng: 'Brand Color', kor: '브랜드 컬러', tag: '색상', desc: '브랜드를 대표하는 고유한 색상이에요. 색상만으로 브랜드를 연상시킬 수 있어요.' },
                    { eng: 'CI', kor: '기업 이미지 통합', tag: '전략', desc: '기업의 이념·문화·비전을 시각적·언어적으로 통일해 표현하는 전략이에요.' },
                    { eng: 'Brand Guideline', kor: '브랜드 가이드라인', tag: '문서', desc: '로고, 컬러, 폰트 등 브랜드 요소의 올바른 사용법을 규정한 문서예요.' },
                    { eng: 'Tagline', kor: '태그라인', tag: '언어', desc: '브랜드의 핵심 가치나 메시지를 짧고 인상적으로 표현한 슬로건 문구예요.' },
                ]
            },
            {
                id: 'hig', name: 'Apple HIG', short: 'HIG', words: [
                    { eng: 'Clarity', kor: '명확성', tag: '원칙', desc: 'Apple HIG 3대 원칙. 텍스트는 읽기 쉽고, 아이콘은 명확하며 기능이 한눈에 보여야 해요.' },
                    { eng: 'SF Symbols', kor: 'SF 심볼', tag: '아이콘', desc: 'Apple이 제공하는 공식 아이콘 라이브러리예요. 텍스트와 자동 정렬돼요.' },
                    { eng: 'Dynamic Type', kor: '다이나믹 타입', tag: '접근성', desc: '사용자 글자 크기 설정에 맞게 앱 텍스트가 자동 조정되는 iOS 기능이에요.' },
                    { eng: 'Safe Area', kor: '안전 영역', tag: '레이아웃', desc: '노치, 홈 인디케이터 등 시스템 UI와 겹치지 않게 콘텐츠를 배치해야 하는 영역이에요.' },
                    { eng: 'Haptic Feedback', kor: '햅틱 피드백', tag: '인터랙션', desc: '사용자가 버튼을 누를 때 물리적 진동으로 반응을 전달하는 기술이에요.' },
                ]
            },
            {
                id: 'lawsofux', name: 'Laws of UX', short: 'Laws of UX', words: [
                    { eng: "Fitts's Law", kor: '피츠의 법칙', tag: '심리법칙', desc: '목표물 클릭 시간은 거리에 비례하고 크기에 반비례해요.' },
                    { eng: "Hick's Law", kor: '힉의 법칙', tag: '심리법칙', desc: '선택지가 많을수록 결정 시간이 길어지는 법칙이에요.' },
                    { eng: "Jakob's Law", kor: '야콥의 법칙', tag: '휴리스틱', desc: '사용자는 다른 사이트에서 익힌 패턴 그대로 작동하기를 기대해요.' },
                    { eng: "Miller's Law", kor: '밀러의 법칙', tag: '심리법칙', desc: '사람의 단기 기억은 한 번에 7±2개 항목을 처리해요.' },
                    { eng: 'Gestalt Theory', kor: '게슈탈트 이론', tag: '게슈탈트', desc: '인간은 개별 요소보다 전체 구조와 패턴을 먼저 인식한다는 시각 심리 이론이에요.' },
                    { eng: 'Doherty Threshold', kor: '도허티 임계값', tag: '심리법칙', desc: '시스템이 400ms 이내로 응답해야 사용자가 기다린다고 느끼지 않는 법칙이에요.' },
                ]
            },
        ]
    },
    uiux: {
        name: '웹·UI·UX 디자인', color: '#185FA5', light: '#85B7EB', bg: '#E6F1FB', icon: '🖥️', subs: [
            {
                id: 'ui-comp', name: 'UI 컴포넌트', short: '컴포넌트', words: [
                    { eng: 'App Bar', kor: '앱 바', tag: '컴포넌트', desc: '앱 화면 상단에 위치해 앱 이름, 내비게이션, 주요 액션을 표시하는 영역이에요.' },
                    { eng: 'Tab Bar', kor: '탭 바', tag: '네비게이션', desc: 'iOS 앱 하단의 주요 섹션 전환 탭 영역이에요.' },
                    { eng: 'Modal', kor: '모달', tag: '모달', desc: '현재 흐름을 잠시 차단하고 사용자의 집중을 요구하는 오버레이 UI예요.' },
                    { eng: 'Snackbar', kor: '스낵바', tag: '피드백', desc: '화면 하단에 잠깐 나타났다 사라지는 간단한 알림 메시지예요.' },
                    { eng: 'Skeleton UI', kor: '스켈레톤 UI', tag: '피드백', desc: '콘텐츠가 로드될 때까지 레이아웃 구조를 회색으로 보여주는 로딩 화면이에요.' },
                    { eng: 'Carousel', kor: '캐로셀', tag: '컴포넌트', desc: '여러 콘텐츠를 슬라이드로 순환해 보여주는 UI 패턴이에요.' },
                    { eng: 'Chips', kor: '칩', tag: '입력', desc: '선택한 항목을 작고 간결하게 표시하는 UI 요소예요.' },
                    { eng: 'Tooltip', kor: '툴팁', tag: '피드백', desc: '마우스를 올리거나 탭할 때 나타나는 작은 설명 박스예요.' },
                ]
            },
            {
                id: 'ux-core', name: 'UX 핵심', short: 'UX', words: [
                    { eng: 'User Journey Map', kor: '사용자 여정 지도', tag: 'UX기초', desc: '사용자가 서비스를 이용하는 전체 과정을 타임라인으로 시각화한 도구예요.' },
                    { eng: 'Wireframe', kor: '와이어프레임', tag: '설계', desc: '화면 구조를 선으로만 표현한 초안 도면이에요.' },
                    { eng: 'User Flow', kor: '유저 플로우', tag: '설계', desc: '사용자가 특정 목표를 달성하기 위해 거치는 화면 이동 경로를 도식화한 것이에요.' },
                    { eng: 'Dark Pattern', kor: '다크 패턴', tag: '윤리', desc: '사용자를 의도적으로 혼란에 빠뜨리거나 원치 않는 행동을 유도하는 비윤리적 UI 설계예요.' },
                    { eng: 'Nudge', kor: '넛지', tag: 'UX기초', desc: '강요 없이 자연스러운 힌트로 특정 방향으로 행동을 유도하는 기법이에요.' },
                    { eng: 'Onboarding', kor: '온보딩', tag: 'UX기초', desc: '앱을 처음 사용하는 사람에게 핵심 기능을 소개하는 첫 경험 과정이에요.' },
                    { eng: 'Design System', kor: '디자인 시스템', tag: '시스템', desc: '일관된 UI를 위한 색상, 폰트, 컴포넌트 규칙 모음집이에요.' },
                    { eng: 'Accessibility', kor: '접근성', tag: '접근성', desc: '장애인·고령자도 불편 없이 이용할 수 있게 배려한 설계예요.' },
                ]
            },
        ]
    },
    psych: {
        name: '심리·행동 디자인', color: '#5B21B6', light: '#C4B5FD', bg: '#F0E8FE', icon: '🧠', subs: [
            {
                id: 'motivation', name: '동기와 정서', short: '동기·정서', words: [
                    { eng: 'Achievement Motivation', kor: '성취 동기', tag: '동기와 정서', desc: '어려운 과제를 해결하고 높은 기준을 달성하려는 내적 욕구예요.' },
                    { eng: 'Loss Aversion', kor: '손실 회피', tag: '동기와 정서', desc: '이득보다 손실을 훨씬 크게 느끼는 심리예요.' },
                    { eng: 'Arousal', kor: '각성', tag: '동기와 정서', desc: '신체적·심리적 활성화 수준이에요. 최적 각성 상태(몰입)를 유도하는 것이 좋은 UX의 핵심이에요.' },
                    { eng: 'Autonomy', kor: '자율성', tag: '동기와 정서', desc: '스스로 선택하고 결정한다는 느낌이에요.' },
                    { eng: 'Anxiety', kor: '불안', tag: '동기와 정서', desc: '불확실한 상황에서 발생하는 긴장·걱정 상태예요. 복잡한 UI가 사용자 불안을 유발해요.' },
                ]
            },
            {
                id: 'social-psych', name: '사회심리', short: '사회심리', words: [
                    { eng: 'Social Proof', kor: '사회적 증거', tag: '사회심리', desc: '"10만 명 사용 중"처럼 타인 행동을 참고해 판단하는 경향이에요.' },
                    { eng: 'Conformity', kor: '동조', tag: '사회심리', desc: '다수의 의견이나 행동에 맞추려는 경향이에요.' },
                    { eng: 'Reciprocity', kor: '상호성 원리', tag: '사회심리', desc: '무언가를 받으면 돌려줘야 한다는 심리적 의무감이에요.' },
                ]
            },
            {
                id: 'learning-psych', name: '학습심리', short: '학습심리', words: [
                    { eng: 'Reinforcement', kor: '강화', tag: '학습심리', desc: '특정 행동 이후 보상을 제공해 그 행동을 반복하게 만드는 것이에요.' },
                    { eng: 'Gamification', kor: '게임화', tag: '학습심리', desc: '게임 요소를 서비스에 적용해 참여도를 높이는 기법이에요.' },
                    { eng: 'Habit Loop', kor: '습관 루프', tag: '학습심리', desc: '신호→반복 행동→보상 3단계로 이루어지는 습관 형성 모델이에요.' },
                    { eng: 'Spacing Effect', kor: '간격 효과', tag: '학습심리', desc: '학습을 나눠 반복할 때 기억 효율이 높아지는 현상이에요.' },
                    { eng: 'Variable Ratio Schedule', kor: '가변 비율 강화', tag: '학습심리', desc: '예측할 수 없는 간격으로 보상을 제공해 가장 강한 행동 지속 효과를 내요.' },
                ]
            },
        ]
    },
    editorial: {
        name: '편집·출판 디자인', color: '#7C3AED', light: '#C4B5FD', bg: '#F5F3FF', icon: '✏️', subs: [
            {
                id: 'layout-ed', name: '레이아웃', short: '레이아웃', words: [
                    { eng: 'Grid', kor: '그리드', tag: '레이아웃', desc: '디자인 요소를 일관성 있게 배열하기 위한 수직·수평 안내선 구조예요.' },
                    { eng: 'Margin', kor: '마진', tag: '레이아웃', desc: '편집면을 둘러싼 여백이에요.' },
                    { eng: 'Gutter', kor: '거터', tag: '레이아웃', desc: '컬럼과 컬럼 사이의 간격, 또는 책의 중앙 여백이에요.' },
                    { eng: 'Bleed', kor: '블리드', tag: '인쇄기술', desc: '재단 시 흰 선이 생기지 않도록 재단선 바깥으로 이미지를 늘리는 영역이에요.' },
                    { eng: 'Folio', kor: '폴리오', tag: '편집기초', desc: '인쇄물의 각 페이지에 표시되는 페이지 번호예요.' },
                ]
            },
            {
                id: 'typo-ed', name: '타이포그래피', short: '타이포', words: [
                    { eng: 'Serif', kor: '세리프', tag: '타이포', desc: '글자 끝에 있는 돌출된 부분이에요. 명조체가 대표적이에요.' },
                    { eng: 'Sans-serif', kor: '산세리프', tag: '타이포', desc: '글자 끝에 꺾임이 없는 폰트예요. 고딕체가 대표적이에요.' },
                    { eng: 'Leading', kor: '행간', tag: '타이포', desc: '줄과 줄 사이의 수직 간격이에요.' },
                    { eng: 'Kerning', kor: '커닝', tag: '타이포', desc: '두 글자 사이의 공간을 개별 조정하는 것이에요.' },
                    { eng: 'Tracking', kor: '트래킹', tag: '타이포', desc: '문장·문단 전체의 자간을 일괄 조정하는 것이에요.' },
                ]
            },
            {
                id: 'print-ed', name: '인쇄·색상', short: '인쇄', words: [
                    { eng: 'CMYK', kor: 'CMYK', tag: '색상시스템', desc: '인쇄용 색상 시스템으로 색을 혼합할수록 어두워지는 감산 혼합 방식이에요.' },
                    { eng: 'RGB', kor: 'RGB', tag: '색상시스템', desc: '스크린용 색상 시스템으로 색을 혼합할수록 밝아지는 가산 혼합 방식이에요.' },
                    { eng: 'Pantone', kor: '팬톤', tag: '색상시스템', desc: '표준화된 컬러 매칭 시스템이에요. 모든 색조에 고유 번호가 부여돼요.' },
                    { eng: 'DPI', kor: 'DPI', tag: '인쇄기술', desc: '인쇄물의 해상도 단위. 1인치 안의 점 수예요. 인쇄물은 300dpi 이상을 권장해요.' },
                    { eng: 'Die Cut', kor: '다이컷', tag: '인쇄마감', desc: '날카로운 칼날 틀로 인쇄물을 원하는 형태로 재단하는 방법이에요.' },
                ]
            },
        ]
    },
    motion: {
        name: '영상·모션 디자인', color: '#0369A1', light: '#7DD3FC', bg: '#E0F2FE', icon: '🎬', subs: [
            {
                id: 'motion-basic', name: '모션 기초', short: '기초', words: [
                    { eng: 'Motion Graphics', kor: '모션 그래픽', tag: '기초', desc: '정적인 그래픽에 움직임을 더해 동적인 시각 콘텐츠를 만드는 디자인 분야예요.' },
                    { eng: 'Keyframe', kor: '키프레임', tag: '기초', desc: '애니메이션에서 특정 시점의 상태를 정의하는 기준점이에요.' },
                    { eng: 'Easing', kor: '이징', tag: '기초', desc: '애니메이션 시작·끝의 속도를 가감속해 자연스럽게 만드는 방법이에요.' },
                    { eng: 'Frame Rate', kor: '프레임 레이트', tag: '기초', desc: '1초에 표시되는 프레임 수예요. 영화 24fps, 웹 30~60fps가 일반적이에요.' },
                    { eng: 'Storyboard', kor: '스토리보드', tag: '기획', desc: '영상의 장면 구성을 그림과 설명으로 시각화한 기획 문서예요.' },
                    { eng: 'Compositing', kor: '합성', tag: '기술', desc: '여러 이미지·영상 레이어를 하나의 완성된 장면으로 합치는 작업이에요.' },
                    { eng: 'Lottie', kor: '로티', tag: '기술', desc: 'After Effects 애니메이션을 JSON으로 내보내 웹·앱에 가볍게 구현하는 라이브러리예요.' },
                    { eng: 'Kinetic Typography', kor: '키네틱 타이포그래피', tag: '스타일', desc: '텍스트에 움직임을 더해 메시지를 역동적으로 전달하는 모션 기법이에요.' },
                ]
            },
            {
                id: 'motion-tech', name: '모션 기술', short: '기술', words: [
                    { eng: 'Parallax Effect', kor: '패럴랙스 효과', tag: '기술', desc: '스크롤 시 전경과 배경이 서로 다른 속도로 움직여 3D 깊이감을 주는 시각 효과예요.' },
                    { eng: 'Loop Animation', kor: '루프 애니메이션', tag: '기술', desc: '끝과 시작이 연결되어 무한 반복되는 애니메이션이에요.' },
                    { eng: 'Morph Animation', kor: '모프 애니메이션', tag: '스타일', desc: '하나의 형태가 다른 형태로 자연스럽게 변형되는 애니메이션이에요.' },
                    { eng: 'Micro Animation', kor: '마이크로 애니메이션', tag: '스타일', desc: '버튼 호버, 좋아요 터치처럼 작고 정밀한 UI 인터랙션 애니메이션이에요.' },
                ]
            },
        ]
    },
    brand: {
        name: '브랜드·BI 디자인', color: '#BE185D', light: '#F9A8D4', bg: '#FCE7F3', icon: '🏷️', subs: [
            {
                id: 'brand-id', name: '브랜드 아이덴티티', short: '아이덴티티', words: [
                    { eng: 'CI', kor: '기업 아이덴티티 (CI)', tag: '브랜드기초', desc: '기업의 가치관과 비전을 로고, 컬러, 슬로건으로 통일해 표현하는 전략이에요.' },
                    { eng: 'BI', kor: '브랜드 아이덴티티 (BI)', tag: '브랜드기초', desc: '특정 브랜드의 고유한 가치를 로고, 컬러, 타이포로 시각화한 것이에요.' },
                    { eng: 'Symbol Mark', kor: '심벌마크', tag: '로고', desc: '글자 없이 도형·그림으로만 구성된 브랜드 대표 아이콘이에요.' },
                    { eng: 'Wordmark', kor: '워드마크', tag: '로고', desc: '브랜드 이름을 특별한 글자체로 디자인한 로고예요.' },
                    { eng: 'Lettermark', kor: '레터마크', tag: '로고', desc: '브랜드 이름의 이니셜만으로 구성한 로고예요. IBM이 대표적이에요.' },
                ]
            },
            {
                id: 'brand-sys', name: '브랜드 시스템', short: '시스템', words: [
                    { eng: 'Brand Guideline', kor: '브랜드 가이드라인', tag: '시스템', desc: '로고, 컬러, 폰트 등 브랜드 요소의 올바른 사용법을 규정한 문서예요.' },
                    { eng: 'Brand Color', kor: '브랜드 컬러', tag: '시스템', desc: '브랜드를 대표하는 고유 색상이에요.' },
                    { eng: 'Slogan', kor: '슬로건', tag: '브랜드기초', desc: '브랜드의 핵심 가치를 짧고 강렬하게 표현한 문구예요.' },
                    { eng: 'Brand Voice', kor: '브랜드 보이스', tag: '시스템', desc: '브랜드가 고객에게 말하는 어조와 방식이에요.' },
                    { eng: 'Rebranding', kor: '리브랜딩', tag: '전략', desc: '기존 브랜드 아이덴티티를 새롭게 바꾸는 작업이에요.' },
                ]
            },
        ]
    },
    furniture: {
        name: '가구 디자인', color: '#059669', light: '#6EE7B7', bg: '#ECFDF5', icon: '🪑', subs: [
            {
                id: 'furniture-mat', name: '가구 소재', short: '소재', words: [
                    { eng: 'Solid Wood', kor: '원목', tag: '소재', desc: '나무를 그대로 가공한 순수 목재예요. 내구성 높고 질감이 깊어요.' },
                    { eng: 'Veneer', kor: '베니어', tag: '소재', desc: '원목을 얇게 잘라낸 판재로, 합판 위에 붙여 고급 외관을 내요.' },
                    { eng: 'MDF', kor: 'MDF', tag: '소재', desc: '목재 섬유를 압축해 만든 인공 판재예요. 도장에 적합하지만 습기에 약해요.' },
                    { eng: 'Laminate', kor: '라미네이트', tag: '마감', desc: '종이나 필름에 수지를 함침해 만든 표면 마감재예요.' },
                    { eng: 'Upholstery', kor: '어포울스터리', tag: '마감', desc: '소파나 의자 프레임에 폼, 스프링, 패브릭을 씌워 완성하는 작업이에요.' },
                ]
            },
            {
                id: 'furniture-str', name: '가구 구조', short: '구조', words: [
                    { eng: 'Joinery', kor: '조인트', tag: '구조', desc: '나무 조각을 서로 연결하는 방법이에요. 못 없이 나무끼리 맞물리게 해요.' },
                    { eng: 'Cantilever', kor: '캔틸레버', tag: '구조', desc: '한쪽만 고정하고 나머지는 공중에 떠 있는 구조예요.' },
                    { eng: 'Knock-Down', kor: '노크다운', tag: '구조', desc: '사용자가 직접 조립·분해할 수 있는 가구예요. 이케아가 대표적이에요.' },
                    { eng: 'Modularity', kor: '모듈성', tag: '구조', desc: '여러 유닛을 조합해 다양한 형태로 구성할 수 있는 설계 방식이에요.' },
                    { eng: 'Ergonomic Seating', kor: '인체공학 좌석', tag: '구조', desc: '척추 곡선, 팔꿈치 높이 등을 고려해 장시간 앉아도 피로하지 않게 설계된 구조예요.' },
                ]
            },
        ]
    },
    package: {
        name: '패키지 디자인', color: '#D97706', light: '#FCD34D', bg: '#FFF7ED', icon: '📦', subs: [
            {
                id: 'pkg-str', name: '패키지 구조', short: '구조', words: [
                    { eng: 'Dieline', kor: '다이라인', tag: '구조', desc: '패키지를 평면으로 펼쳐 보여주는 전개 도면이에요.' },
                    { eng: 'Thomson', kor: '톰슨 (도무송)', tag: '제조', desc: '목형판으로 인쇄물을 박스 형태로 잘라내는 공정이에요.' },
                    { eng: 'Unboxing Experience', kor: '언박싱 경험', tag: '구조', desc: '패키지를 개봉하는 전체 과정이 주는 감동과 경험이에요.' },
                    { eng: 'Corrugated Board', kor: '골판지', tag: '소재', desc: '물결 모양의 심지를 두 장의 라이너 사이에 끼워 만든 판지예요.' },
                ]
            },
            {
                id: 'pkg-print', name: '인쇄·후가공', short: '후가공', words: [
                    { eng: 'Laminating', kor: '라미네이팅', tag: '후가공', desc: '인쇄 후 표면에 필름을 코팅하는 후가공이에요.' },
                    { eng: 'Foil Stamping', kor: '금·은박', tag: '후가공', desc: '금속성 박 필름을 열과 압력으로 붙이는 기법이에요.' },
                    { eng: 'Embossing', kor: '엠보싱', tag: '후가공', desc: '종이 표면을 볼록하게 올려 입체감을 주는 후가공이에요.' },
                    { eng: 'Spot UV', kor: '스팟 UV', tag: '후가공', desc: '특정 부분에만 UV 코팅을 입혀 강조하는 기법이에요.' },
                    { eng: 'Sustainable Packaging', kor: '친환경 패키지', tag: '구조', desc: '재활용 가능하거나 생분해되는 소재로 환경 부하를 줄인 패키지예요.' },
                ]
            },
        ]
    },
    product: {
        name: '산업·제품 디자인', color: '#0F6E56', light: '#5DCAA5', bg: '#E1F5EE', icon: '📦', subs: [
            {
                id: 'prod', name: '제품 디자인', short: '제품', words: [
                    { eng: 'Ergonomics', kor: '인체공학', tag: '기초', desc: '사람의 신체 구조와 움직임에 맞게 제품을 설계하는 학문이에요.' },
                    { eng: 'CMF', kor: 'CMF', tag: '기초', desc: 'Color, Material, Finish. 제품의 색상, 소재, 표면 처리를 결정하는 영역이에요.' },
                    { eng: 'Prototype', kor: '프로토타입', tag: '제작', desc: '최종 제품 전에 만드는 시험 모델이에요.' },
                    { eng: 'Design Thinking', kor: '디자인 씽킹', tag: '방법론', desc: '공감→정의→아이디어→시제품→테스트의 5단계 창의적 문제 해결 방법론이에요.' },
                ]
            },
        ]
    },
    space: {
        name: '환경·공간 디자인', color: '#BA7517', light: '#EF9F27', bg: '#FAEEDA', icon: '🏛️', subs: [
            {
                id: 'interior', name: '인테리어', short: '인테리어', words: [
                    { eng: 'Space Planning', kor: '공간 계획', tag: '기초', desc: '실내 공간 안에서 가구, 통로, 기능 구역을 배치하는 과정이에요.' },
                    { eng: 'Zoning', kor: '조닝', tag: '공간', desc: '공간을 기능에 따라 구역으로 나누는 것이에요.' },
                    { eng: 'Biophilic Design', kor: '자연 친화 디자인', tag: '기초', desc: '자연 요소를 실내에 도입해 심리적 안정을 높이는 디자인이에요.' },
                    { eng: 'Wayfinding', kor: '웨이파인딩', tag: '사인', desc: '공간에서 방문객이 길을 찾을 수 있게 돕는 사인 시스템이에요.' },
                ]
            },
        ]
    },
    fashion: {
        name: '패션·공예 디자인', color: '#993556', light: '#ED93B1', bg: '#FBEAF0', icon: '👗', subs: [
            {
                id: 'fashion-main', name: '패션', short: '패션', words: [
                    { eng: 'Silhouette', kor: '실루엣', tag: '실루엣', desc: '옷 전체의 외곽선이 만드는 형태적 인상이에요.' },
                    { eng: 'Draping', kor: '드레이핑', tag: '제작', desc: '천을 마네킹에 직접 핀으로 꽂아가며 형태를 잡는 패턴 제작법이에요.' },
                    { eng: 'Colorway', kor: '컬러웨이', tag: '색채', desc: '같은 디자인을 여러 색상으로 출시할 때 각 색상 조합이에요.' },
                ]
            },
            {
                id: 'craft', name: '공예', short: '공예', words: [
                    { eng: 'Throwing', kor: '물레 성형', tag: '도자', desc: '회전하는 물레 위에서 손으로 흙을 올려 형태를 잡는 도자기 제작 방법이에요.' },
                    { eng: 'Glaze', kor: '유약', tag: '도자', desc: '도자기 표면에 바르는 유리질 코팅재로 구우면 광택 있는 표면이 돼요.' },
                    { eng: 'Weaving', kor: '직조', tag: '섬유', desc: '날실과 씨실을 교차시켜 천을 만드는 기법이에요.' },
                    { eng: 'Embroidery', kor: '자수', tag: '섬유', desc: '바늘과 실로 천 위에 문양이나 그림을 수놓는 공예예요.' },
                ]
            },
        ]
    },
    method: {
        name: '디자인 방법론', color: '#3B6D11', light: '#97C459', bg: '#EAF3DE', icon: '📐', subs: [
            {
                id: 'methodology', name: '방법론', short: '방법론', words: [
                    { eng: 'Design Thinking', kor: '디자인 씽킹', tag: '방법론', desc: '공감→정의→아이디어→시제품→테스트의 5단계 인간 중심 방법론이에요.' },
                    { eng: 'Double Diamond', kor: '더블 다이아몬드', tag: '방법론', desc: '발산→수렴을 두 번 반복하는 영국 디자인 위원회 프로세스 모델이에요.' },
                    { eng: 'Agile', kor: '애자일', tag: '애자일', desc: '작은 단위로 나눠 반복적으로 개발·피드백하는 유연한 방법론이에요.' },
                    { eng: 'Scrum', kor: '스크럼', tag: '애자일', desc: '1~4주 단위 스프린트로 작업을 나누는 애자일 프레임워크예요.' },
                    { eng: 'MVP', kor: '최소 기능 제품', tag: '프로세스', desc: '핵심 기능만 포함한 최소 제품을 먼저 출시해 피드백을 받는 전략이에요.' },
                    { eng: 'A/B Testing', kor: 'A/B 테스트', tag: '리서치', desc: '두 가지 디자인 버전을 실제 사용자에게 나눠 보여주고 성과를 비교하는 실험이에요.' },
                ]
            },
        ]
    },
    dev: {
        name: '개발·기술 용어', color: '#854F0B', light: '#EF9F27', bg: '#FAEEDA', icon: '⚙️', subs: [
            {
                id: 'frontend', name: '프론트엔드', short: '프론트엔드', words: [
                    { eng: 'HTML', kor: 'HTML', tag: '웹기술', desc: '웹페이지의 구조와 콘텐츠를 정의하는 마크업 언어예요.' },
                    { eng: 'CSS', kor: 'CSS', tag: '웹기술', desc: 'HTML에 색상, 폰트, 레이아웃 스타일을 입히는 언어예요.' },
                    { eng: 'JavaScript', kor: '자바스크립트', tag: '웹기술', desc: '웹페이지에 동적 기능을 추가하는 프로그래밍 언어예요.' },
                    { eng: 'Framework', kor: '프레임워크', tag: '웹기술', desc: 'React, Vue처럼 개발을 효율화하는 코드 틀이에요.' },
                    { eng: 'Responsive Web', kor: '반응형 웹', tag: '웹기술', desc: '화면 크기에 따라 레이아웃이 자동 조정되는 웹 디자인 방식이에요.' },
                ]
            },
            {
                id: 'backend', name: '백엔드', short: '백엔드', words: [
                    { eng: 'API', kor: 'API', tag: '웹기술', desc: '소프트웨어 간 데이터를 주고받는 규칙과 방법이에요.' },
                    { eng: 'Database', kor: '데이터베이스', tag: '데이터', desc: '데이터를 체계적으로 저장하고 관리하는 시스템이에요.' },
                    { eng: 'CDN', kor: 'CDN', tag: '인프라', desc: '전 세계 서버에 파일을 분산 저장해 빠르게 전송하는 시스템이에요.' },
                    { eng: 'Cloud Computing', kor: '클라우드 컴퓨팅', tag: '인프라', desc: '인터넷으로 서버·스토리지를 필요한 만큼 빌려 쓰는 기술이에요.' },
                    { eng: 'JWT', kor: 'JWT', tag: '보안', desc: '사용자 인증 정보를 JSON으로 인코딩한 토큰 기반 인증 방식이에요.' },
                ]
            },
        ]
    },
    mkt: {
        name: '마케팅·분석', color: '#5F5E5A', light: '#B4B2A9', bg: '#F1EFE8', icon: '📣', subs: [
            {
                id: 'marketing', name: '마케팅', short: '마케팅', words: [
                    { eng: 'CTR', kor: '클릭률 (CTR)', tag: '지표', desc: '광고나 링크를 본 사람 중 실제로 클릭한 비율이에요.' },
                    { eng: 'CRM', kor: '고객 관계 관리', tag: '마케팅', desc: '고객 데이터를 분석해 개인화 마케팅으로 만족도와 충성도를 높이는 전략이에요.' },
                    { eng: 'Conversion Rate', kor: '전환율', tag: '지표', desc: '특정 행동(구매·가입)을 완료한 사용자의 비율이에요.' },
                    { eng: 'Funnel', kor: '퍼널', tag: '분석', desc: '사용자가 목표 달성을 위해 거치는 단계로 깔때기 모양의 모델이에요.' },
                    { eng: 'Retention', kor: '재방문율', tag: '지표', desc: '서비스에 사용자가 얼마나 자주 돌아오는지 측정하는 지표예요.' },
                    { eng: 'SEO', kor: 'SEO', tag: '마케팅', desc: '검색 결과 상위 노출을 위한 전략이에요.' },
                    { eng: 'Landing Page', kor: '랜딩 페이지', tag: '마케팅', desc: '광고 클릭 후 유입되는 전용 웹페이지예요.' },
                ]
            },
        ]
    },
};

/* ════════════════════════════════════════
   Data Management & State
════════════════════════════════════════ */
let USER = null;
let P = {
    todayWords: 0,
    totalWords: 0,
    streak: 0,
    quizCount: 0,
    lastDate: ''
};

function lsGet(k) { try { return localStorage.getItem(k) } catch (e) { return null } }
function lsSet(k, v) { try { localStorage.setItem(k, v) } catch (e) { } }
function lsDel(k) { try { localStorage.removeItem(k) } catch (e) { } }

function loadState() {
    try { const u = lsGet('dw_user'); if (u) USER = JSON.parse(u) } catch (e) { }
    try { const p = lsGet('dw_progress'); if (p) P = JSON.parse(p) } catch (e) { }

    const today = new Date().toDateString();
    if (P.lastDate && P.lastDate !== today) {
        const diff = Math.floor((new Date(today) - new Date(P.lastDate)) / 86400000);
        if (diff > 1) P.streak = 0;
        P.todayWords = 0;
    }
    if (!P.lastDate) P.lastDate = new Date().toDateString();
}

function saveP() { if (USER) lsSet('dw_progress', JSON.stringify(P)) }
function saveU(u) { lsSet('dw_user', JSON.stringify(u)) }

/* ════════════════════════════════════════
   Authentication Logic
════════════════════════════════════════ */
const MOCK = {
    google: { email: 'user@gmail.com', avatar: '😎', provider: 'google' },
    kakao: { email: 'user@kakao.com', avatar: '😄', provider: 'kakao' },
};

function doLogin(p) {
    const providerUser = MOCK[p];
    if (!providerUser) return;
    
    // In a real app, we'd check if this social account already has an associated user record.
    // Here we simulate this by checking localStorage for a user with the same email.
    const savedUser = lsGet(`dw_user_${providerUser.email}`);
    
    if (savedUser) {
        USER = JSON.parse(savedUser);
        saveU(USER);
        finishLogin();
    } else {
        // New User detected - proceed to setup
        USER = { ...providerUser, name: '' }; // Temporary user without a name
        showSc('setup');
    }
}

function finishLogin() {
    setSbarLight();
    updateHome();
    updateMy();
    showSc('home');
    lsSet('dw_user', JSON.stringify(USER)); // Current session user
}

function completeSetup() {
    const input = document.getElementById('setupUsername');
    const name = input.value.trim();
    const tip = document.getElementById('setupTip');

    if (name.length < 2) {
        tip.textContent = '최소 2자 이상 입력해주세요.';
        tip.classList.add('error');
        return;
    }

    // Check uniqueness (Simulated)
    const taken = JSON.parse(lsGet('dw_taken_names') || '[]');
    if (taken.includes(name)) {
        tip.textContent = '이미 사용 중인 이름이에요.';
        tip.classList.add('error');
        return;
    }

    // Success
    USER.name = name;
    taken.push(name);
    lsSet('dw_taken_names', JSON.stringify(taken));
    lsSet(`dw_user_${USER.email}`, JSON.stringify(USER)); // Store permanently by email
    
    finishLogin();
}

function doLogout() {
    USER = null;
    lsDel('dw_user');
    setSbarDark();
    showSc('login');
}

function setSbarDark() {
    const b = document.getElementById('topSbar');
    if (b) b.className = 'sbar dark';
}

function setSbarLight() {
    const b = document.getElementById('topSbar');
    if (b) b.className = 'sbar light';
}

/* ════════════════════════════════════════
   Screen Updates
════════════════════════════════════════ */
function updateHome() {
    const n = P.todayWords, g = 20, pct = Math.min(100, Math.round(n / g * 100));
    document.getElementById('progNum').innerHTML = n + ' <small>/ ' + g + '단어</small>';
    document.getElementById('progPct').textContent = pct + '%';
    document.getElementById('progFill').style.width = pct + '%';
    document.getElementById('progSub').textContent = n >= g ? '오늘 목표 달성! 🎉' : '목표까지 ' + (g - n) + '단어 남았어요';

    const bn = document.getElementById('authBanner');
    const bt = document.getElementById('authBannerTxt');
    
    bn.className = 'auth-banner on';
    bt.textContent = USER.name + '님의 기록이 안전하게 저장되고 있어요 ✓';
    
    if (USER) document.getElementById('homeGreet').textContent = USER.name + '님, 안녕하세요 👋';
}

function updateMy() {
    if (!USER) return;
    document.getElementById('guestCta').style.display = 'none';
    document.getElementById('logoutBtn').textContent = '로그아웃';
    document.getElementById('profileEmoji').textContent = USER.avatar;
    document.getElementById('profileName').textContent = USER.name;
    document.getElementById('profileEmail').textContent = USER.email;

    const pm = { google: '🔵 Google 계정', kakao: '🟡 카카오 계정' };
    document.getElementById('profileProvider').textContent = pm[USER.provider];
    document.getElementById('myTotal').textContent = P.totalWords;
    document.getElementById('myStreak').textContent = P.streak + '🔥';
    document.getElementById('myQuiz').textContent = P.quizCount;
    document.getElementById('cpStreak').textContent = P.streak;

    const msgs = ['오늘도 학습을 시작해보세요!', '첫날 학습 완료! 내일도 와요 🌱', '이틀 연속! 습관이 만들어지고 있어요', '3일 연속 달성! 훌륭해요 🔥', '1주일 연속! 대단해요 ⭐'];
    document.getElementById('streakMsg').textContent = msgs[Math.min(P.streak, msgs.length - 1)];
    document.getElementById('streakSub').textContent = '기록이 쌓일수록 실력이 올라요';
}

function showSc(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById('sc-' + id);
    if (target) target.classList.add('active');
    if (id === 'home') updateHome();
    if (id === 'mypage') updateMy();

    // Reset scroll and search
    const body = document.querySelector('.body');
    if (body) body.scrollTop = 0;
    
    if (id !== 'words') {
        const wsb = document.getElementById('wlSearchBar');
        if (wsb) wsb.style.display = 'none';
        const wsi = document.getElementById('wlSearchInput');
        if (wsi) wsi.value = '';
    }
}

/* ════════════════════════════════════════
   Word List & Category Logic
════════════════════════════════════════ */
let cCat = 'visual', cSub = '', qPool = [], qIdx = 0, qScore = 0;

function goWords(id) {
    if (id === 'search') return; // Handled by showSearchResults
    cCat = id;
    const cat = CATS[id];
    if (!cat) return;
    cSub = cat.subs[0].id;
    document.getElementById('wlTitle').textContent = cat.name;
    document.getElementById('doneBtn').style.background = cat.color;
    document.getElementById('doneBtn').style.display = 'block';
    renderChips();
    renderWords();
    showSc('words');
}

function renderChips() {
    const cat = CATS[cCat], el = document.getElementById('chips');
    if (!el) return;
    el.innerHTML = '';
    cat.subs.forEach(s => {
        const b = document.createElement('button');
        b.className = 'chip';
        const on = s.id === cSub;
        b.style.background = on ? cat.bg : '#F0F0F0';
        b.style.color = on ? cat.color : '#888';
        b.textContent = s.short;
        b.onclick = () => { cSub = s.id; renderChips(); renderWords() };
        suck(b);
        el.appendChild(b);
    });
}

function renderWords() {
    const cat = CATS[cCat], sub = cat.subs.find(s => s.id === cSub);
    const wcnt = document.getElementById('wcnt');
    if (wcnt) wcnt.innerHTML = '총 <strong style="color:' + cat.color + '">' + sub.words.length + '개</strong> 단어';
    const el = document.getElementById('wlist');
    if (!el) return;
    el.innerHTML = '';
    sub.words.forEach(w => {
        const ts = TC[w.tag] || ['#eee', '#555'];
        const c = document.createElement('div');
        c.className = 'wcard';
        c.innerHTML = `
            <div class="wcard-top">
                <div class="wcard-left">
                    <div class="wcard-eng">${w.eng}</div>
                    <div class="wcard-kor">${w.kor}</div>
                    <div class="wcard-row"><span class="wcard-tag" style="background:${ts[0]};color:${ts[1]}">${w.tag}</span></div>
                </div>
                <div class="wcard-chevron">▾</div>
            </div>
            <div class="wcard-desc">${w.desc}</div>
        `;
        c.onclick = () => c.classList.toggle('open');
        el.appendChild(c);
    });
}

/* ════════════════════════════════════════
   Quiz Engine
════════════════════════════════════════ */
function goQuiz() {
    const cat = CATS[cCat], all = cat.subs.flatMap(s => s.words);
    qPool = shuffle([...all]).slice(0, Math.min(5, all.length));
    qIdx = 0; qScore = 0;
    
    document.getElementById('cpWords').textContent = cat.subs.find(s => s.id === cSub).words.length;
    document.getElementById('cpSub').textContent = cat.name + ' 단어를 잘 학습하고 있어요!';
    document.getElementById('cpBtn').style.background = cat.color;
    document.getElementById('cpWords').style.color = cat.color;
    document.getElementById('cpScore').style.color = cat.color;
    document.getElementById('qqlbl').textContent = cat.icon + ' ' + cat.name;
    document.getElementById('qqlbl').style.color = cat.color;
    document.getElementById('qqbox').style.background = cat.bg;
    document.getElementById('cpGuestNote').style.display = (USER && USER.provider === 'guest') ? 'block' : 'none';
    
    renderQ();
    showSc('quiz');
}

function renderQ() {
    const cat = CATS[cCat], tot = qPool.length;
    document.getElementById('qprog').textContent = (qIdx + 1) + '/' + tot;
    const de = document.getElementById('qdots');
    de.innerHTML = '';
    for (let i = 0; i < tot; i++) {
        const d = document.createElement('div');
        d.className = 'qdot';
        d.style.background = i < qIdx ? cat.color : i === qIdx ? cat.light : '#ECEAE4';
        de.appendChild(d);
    }
    const q = qPool[qIdx];
    document.getElementById('qword').textContent = q.eng;
    document.getElementById('qhint').textContent = '[ ' + q.kor + ' ]';
    const all = cat.subs.flatMap(s => s.words);
    const opts = shuffle([q, ...shuffle(all.filter(w => w.eng !== q.eng)).slice(0, 3)]);
    const el = document.getElementById('qopts');
    el.innerHTML = '';
    opts.forEach(o => {
        const b = document.createElement('button');
        b.className = 'qopt';
        b.textContent = o.kor;
        suck(b);
        b.onclick = () => {
            const ok = o.eng === q.eng;
            document.querySelectorAll('.qopt').forEach(x => x.onclick = null);
            b.classList.add(ok ? 'ok' : 'ng');
            if (!ok) document.querySelectorAll('.qopt').forEach(x => { if (x.textContent === q.kor) x.classList.add('ok') });
            if (ok) qScore++;
            setTimeout(() => {
                qIdx++;
                if (qIdx < qPool.length) { renderQ() }
                else {
                    const learned = cat.subs.find(s => s.id === cSub).words.length;
                    P.todayWords = Math.min(20, P.todayWords + learned);
                    P.totalWords += learned; P.quizCount++;
                    const today = new Date().toDateString();
                    if (P.lastDate !== today) { P.streak++; P.lastDate = today }
                    saveP();
                    document.getElementById('cpScore').textContent = qScore + '/' + tot;
                    document.getElementById('cpStreak').textContent = P.streak;
                    showSc('complete');
                }
            }, 900);
        };
        el.appendChild(b);
    });
}

/* ════════════════════════════════════════
   Category Carousel & Interactions
════════════════════════════════════════ */
function initCarousel() {
    const ct = document.getElementById('ct');
    const dots = [document.getElementById('d0'), document.getElementById('d1')];
    if (!ct) return;
    
    let cur = 0, sx = 0, drag = false, mv = false;
    
    function goTo(i) {
        cur = Math.max(0, Math.min(i, 1));
        ct.style.transform = 'translateX(' + (-(cur * 393)) + 'px)';
        dots.forEach((d, j) => { if(d) d.classList.toggle('on', j === cur) });
    }

    ct.addEventListener('touchstart', e => { sx = e.touches[0].clientX; drag = true; mv = false }, { passive: true });
    ct.addEventListener('touchmove', e => { if (drag && Math.abs(e.touches[0].clientX - sx) > 5) mv = true }, { passive: true });
    ct.addEventListener('touchend', e => {
        if (!drag || !mv) { drag = false; return }
        drag = false;
        const dx = e.changedTouches[0].clientX - sx;
        if (dx < -40) goTo(cur + 1); else if (dx > 40) goTo(cur - 1)
    }, { passive: true });

    ct.addEventListener('mousedown', e => { sx = e.clientX; drag = true; mv = false; e.preventDefault() });
    window.addEventListener('mousemove', e => { if (drag && Math.abs(e.clientX - sx) > 5) mv = true });
    window.addEventListener('mouseup', e => {
        if (!drag || !mv) { drag = false; return }
        drag = false;
        const dx = e.clientX - sx;
        if (dx < -40) goTo(cur + 1); else if (dx > 40) goTo(cur - 1)
    });
}

function suck(el, ic) {
    if (!el) return;
    const dn = () => {
        el.style.transform = 'scale(.92)';
        if (ic) ic.style.transform = 'scale(.7) translateX(-4px)';
    };
    const up = () => {
        el.style.transform = '';
        if (ic) ic.style.transform = '';
    };
    el.addEventListener('mousedown', dn);
    el.addEventListener('touchstart', dn, { passive: true });
    window.addEventListener('mouseup', up);
    el.addEventListener('touchend', () => setTimeout(up, 160), { passive: true });
}

/* ════════════════════════════════════════
   Search Logic
════════════════════════════════════════ */
function handleSearch(e) {
    const val = e.target.value.toLowerCase().trim();
    if (val.length < 1) return;
    
    // Find all matching words across all categories
    let results = [];
    Object.values(CATS).forEach(cat => {
        cat.subs.forEach(sub => {
            sub.words.forEach(w => {
                if (w.eng.toLowerCase().includes(val) || w.kor.includes(val)) {
                    results.push({ ...w, cat: cat.name, catColor: cat.color });
                }
            });
        });
    });

    if (results.length > 0 && e.key === 'Enter') {
        // Show result as a special "search result" view
        showSearchResults(results, val);
    }
}

function showSearchResults(results, query) {
    cCat = 'search';
    document.getElementById('wlTitle').textContent = `검색 결과: "${query}"`;
    document.getElementById('doneBtn').style.display = 'none';
    
    const chips = document.getElementById('chips');
    if (chips) chips.innerHTML = '';
    
    const wcnt = document.getElementById('wcnt');
    if (wcnt) wcnt.innerHTML = `총 <strong style="color:var(--primary)">${results.length}개</strong> 단어 발견`;

    const el = document.getElementById('wlist');
    if (!el) return;
    el.innerHTML = '';
    
    results.forEach(w => {
        const ts = TC[w.tag] || ['#eee', '#555'];
        const c = document.createElement('div');
        c.className = 'wcard';
        c.innerHTML = `
            <div class="test-cat-badge" style="font-size:9px; color:${w.catColor}; margin-bottom:4px; font-weight:bold">${w.cat}</div>
            <div class="wcard-top">
                <div class="wcard-left">
                    <div class="wcard-eng">${w.eng}</div>
                    <div class="wcard-kor">${w.kor}</div>
                    <div class="wcard-row"><span class="wcard-tag" style="background:${ts[0]};color:${ts[1]}">${w.tag}</span></div>
                </div>
                <div class="wcard-chevron">▾</div>
            </div>
            <div class="wcard-desc">${w.desc}</div>
        `;
        c.onclick = () => c.classList.toggle('open');
        el.appendChild(c);
    });
    
    showSc('words');
}

function toggleWlSearch() {
    const sb = document.getElementById('wlSearchBar');
    if (!sb) return;
    const isShowing = sb.style.display !== 'none';
    sb.style.display = isShowing ? 'none' : 'block';
    if (!isShowing) document.getElementById('wlSearchInput').focus();
}

function filterWords() {
    const val = document.getElementById('wlSearchInput').value.toLowerCase().trim();
    const cards = document.querySelectorAll('.wcard');
    
    cards.forEach(card => {
        const eng = card.querySelector('.wcard-eng').textContent.toLowerCase();
        const kor = card.querySelector('.wcard-kor').textContent.toLowerCase();
        const show = eng.includes(val) || kor.includes(val);
        card.style.display = show ? 'block' : 'none';
    });
}

function toggleDarkMode() {
    const theme = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', theme);
    lsSet('dw_theme', theme);
    const dmt = document.getElementById('darkModeToggle');
    if (dmt) dmt.classList.toggle('on', theme === 'dark');
}

/* ════════════════════════════════════════
   Initialization
════════════════════════════════════════ */
function shuffle(a) { return a.sort(() => Math.random() - .5) }

function init() {
    loadState();
    
    // Load theme
    const theme = lsGet('dw_theme') || 'light';
    document.body.setAttribute('data-theme', theme);
    const dmt = document.getElementById('darkModeToggle');
    if (dmt) dmt.classList.toggle('on', theme === 'dark');

    // Auth Buttons
    ['Google', 'Kakao'].forEach(p => {
        const b = document.getElementById('btn' + p);
        if (b) {
            suck(b);
            b.onclick = () => doLogin(p.toLowerCase());
        }
    });

    suck(document.getElementById('btnCompleteSetup'));

    // Home CTA Fix
    const ctaH = document.getElementById('ctaHome'), ctaHI = document.getElementById('ctaHomeIcon');
    if (ctaH) {
        const fc = () => ctaH.style.setProperty('background-color', '#FFB1B1', 'important');
        fc();
        ['mouseenter', 'mouseleave', 'focus', 'blur'].forEach(e => ctaH.addEventListener(e, fc));
        suck(ctaH, ctaHI);
    }

    suck(document.getElementById('doneBtn'));
    suck(document.getElementById('cpBtn'));

    // Initial Screen
    if (USER) {
        setSbarLight();
        updateHome();
        updateMy();
        showSc('home');
    } else {
        setSbarDark();
        showSc('login');
    }

    initCarousel();
    renderChips();
    renderWords();
}

window.onload = init;
