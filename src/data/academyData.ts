import { EducationClass, ExhibitionItem, ConsultingPackage, FilmRecipe, SpaceFacility } from '../types';

export const EDUCATION_CLASSES: EducationClass[] = [
  {
    id: 'class-01',
    code: 'EDU-01',
    badgeNumber: '01. Class',
    title: '사진 입문 및 시각 메커니즘',
    titleEn: 'Visual Mechanism & Photographic Fundamentals',
    subtitle: '카메라의 조작을 넘어 사물을 바라보는 고유한 프레임워크 구축',
    shortDesc: '노출 3요소의 유기적 이해와 빛의 감각을 깨우는 파스텔 감성 기초 클래스.',
    fullDesc: '단순한 기계적 조작 매뉴얼을 탈피하여, 렌즈를 통해 세상을 재해석하는 시각적 훈련을 시작합니다. 자연광의 미세한 변화를 읽어내고 일상 속 사물과 여백을 프레이밍하는 독자적인 감각을 기릅니다.',
    theme: 'sage',
    bgColor: '#D1EAE0',
    hoverBgColor: '#BFE0D2',
    accentColor: '#185E43',
    textColor: '#1A1A18',
    badgeTextColor: '#0D4530',
    tag: '기초 입문',
    level: '입문 (Beginner)',
    duration: '6주 (주 1회, 3시간)',
    schedule: '매주 토요일 11:00 - 14:00 또는 수요일 19:00 - 22:00',
    targetAudience: '카메라 수동 모드를 감각적으로 다루고 일상의 시선을 깊이 있게 담고 싶은 분',
    tuition: 420000,
    tuitionDisplay: '420,000원',
    capacity: 8,
    remainingSeats: 3,
    instructor: {
      name: '윤서일',
      role: '아카데미 디렉터 & 파인아트 포토그래퍼',
      bio: '독일 라이프치히 HGB 수학, 국립현대미술관 기획전 및 다수 개인전 참여.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    },
    thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80',
    highlights: [
      '1:1 눈높이에 맞춘 수동 노출 & 피사계 심도 직관적 체득',
      '삼청동 일대 골목과 한옥 정원의 자연광 출사 워크숍',
      '매주 개별 피드백 및 프레임 크리틱 세션 진행',
      '서일 아카데미 전용 기초 컬러 프리셋 패키지 증정'
    ],
    equipmentProvided: ['테더링 모니터', '자연광 반사판 키트', '스튜디오 조명 실습 장비'],
    curriculum: [
      {
        week: 1,
        title: '빛과 메커니즘의 만남',
        focus: '카메라 바디 & 렌즈의 구조적 이해',
        description: '조리개, 셔터스피드, ISO가 만드는 빛의 질감과 노출의 감각적 균형 탐색.',
        practicalWork: '단초점 렌즈를 활용한 심도 제어 및 일상 정물 촬영'
      },
      {
        week: 2,
        title: '여백과 구도의 조형미',
        focus: '미니멀리즘 프레이밍과 네거티브 스페이스',
        description: '화면에서 불필요한 요소를 덜어내고 주 피사체의 침묵과 울림을 극대화하는 시각적 배치.',
        practicalWork: '삼청동 골목 비대칭 프레임 야외 촬영 과제'
      },
      {
        week: 3,
        title: '자연광의 시간대별 뉘앙스',
        focus: '직사광, 확산광, 골든아워와 블루아워',
        description: '창가로 스며드는 부드러운 아침 빛과 해질녘 긴 그림자를 포착하는 라이팅 테크닉.',
        practicalWork: '서일 스페이스 자연광 스튜디오 실내 실습'
      },
      {
        week: 4,
        title: '렌즈의 시야각과 공간감',
        focus: '광각의 왜곡 vs 망원의 압축감',
        description: '초점거리별 화각이 전달하는 심리적 거리감과 감정의 전이.',
        practicalWork: '동일 피사체에 대한 초점거리별 5단 비교 촬영'
      },
      {
        week: 5,
        title: '톤과 질감의 기초 보정',
        focus: '라이트룸을 이용한 파스텔 & 내추럴 톤 빌딩',
        description: '디지털 원본의 다이내믹 레인지를 정돈하고 담백한 색채 밸런스를 만드는 컬러 하모니.',
        practicalWork: '촬영본 10장의 톤 커브 및 HSL 미세 조율'
      },
      {
        week: 6,
        title: '작은 아카이브 발표 & 수료 크리틱',
        focus: '개인별 5점 미니 시리즈 큐레이션',
        description: '자신만의 일관된 시선이 담긴 사진 5점을 프린트하고 수강생들과 함께 나누는 라운드 테이블.',
        practicalWork: '파인아트 파스텔 인화물 전시 및 피드백'
      }
    ]
  },
  {
    id: 'class-02',
    code: 'EDU-02',
    badgeNumber: '02. Class',
    title: '파인아트 사진과 작가적 개념화',
    titleEn: 'Fine Art Photography & Conceptual Narrative',
    subtitle: '기록을 넘어 내면의 철학과 서사를 담아내는 예술 사진 심화 과정',
    shortDesc: '현대 사진의 담론과 개념 설정, 나만의 독창적인 테마 프로젝트 완성.',
    fullDesc: '아름다운 사진을 넘어 질문을 던지는 작품을 만듭니다. 현대미술사 속 사진의 지형을 탐구하고, 개인의 기억, 장소성, 관계성을 바탕으로 완성도 높은 파인아트 연작을 디렉팅합니다.',
    theme: 'rose',
    bgColor: '#FAD6DF',
    hoverBgColor: '#F5BFCF',
    accentColor: '#9B1D45',
    textColor: '#1A1A18',
    badgeTextColor: '#6E0D2C',
    tag: '창작 심화',
    level: '중급 (Intermediate)',
    duration: '8주 (주 1회, 3.5시간)',
    schedule: '매주 목요일 19:00 - 22:30',
    targetAudience: '자신만의 작품 세계를 구축하고 전시/도록 출판을 목표로 하는 창작자',
    tuition: 580000,
    tuitionDisplay: '580,000원',
    capacity: 6,
    remainingSeats: 2,
    instructor: {
      name: '한예린',
      role: '시각예술가 & 파인아트 큐레이터',
      bio: '런던 로열 칼리지 오브 아트(RCA) 사진 석사, 서울시립미술관 신진작가 선정.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    },
    thumbnail: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80',
    highlights: [
      '개인별 맞춤형 아티스트 스테이트먼트(Artist Statement) 첨삭',
      '서일 스페이스 기획 연계 단체전 참여 기회 제공',
      '포트폴리오 리뷰 및 국제 공모전 지원 가이드',
      '에디션 넘버링 및 파인아트 피그먼트 프린팅 실습'
    ],
    equipmentProvided: ['파인아트 페이퍼 샘플북', '컬러 매니지먼트 캘리브레이터', '도록 레퍼런스 라이브러리'],
    curriculum: [
      {
        week: 1,
        title: '현대 사진 예술의 지형도',
        focus: '포토그래피의 예술적 전환점과 주요 작가 연구',
        description: '뉴토포그래픽스, 슈테판 쇼어, 린코 가와우치 등 정적인 파스텔 감각과 현대 사진 문맥 탐구.',
        practicalWork: '영감을 주는 작가 3인 분석 및 창작 모티프 마인드맵 작성'
      },
      {
        week: 2,
        title: '개념의 발견과 언어화',
        focus: '모호한 직관을 명료한 테마로 번역하기',
        description: '자신의 일상과 감정, 역사적 기억 속에서 지속 가능한 연작 주제를 도출하는 텍스트 워크숍.',
        practicalWork: '1차 작업 기획서 및 무드보드 프레젠테이션'
      },
      {
        week: 3,
        title: '시각적 문법과 스타일의 일관성',
        focus: '컬러, 명도, 프레이밍 톤앤매너 고정',
        description: '시리즈 전체를 관통하는 색채 팔레트와 렌즈 운용 규칙을 수립하여 통일성 부여.',
        practicalWork: '테스트 슛 20점 촬영 및 스타일 일관성 점검'
      },
      {
        week: 4,
        title: '중간 크리틱: 시선의 해체와 재구성',
        focus: '초기 작업의 한계 돌파 및 디렉팅',
        description: '게스트 큐레이터 초청 1:1 심층 크리틱을 통해 작업의 밀도와 조형성을 확장.',
        practicalWork: '작업물 중간 인화(A3) 및 집단 피드백'
      },
      {
        week: 5,
        title: '물성과 파인아트 프린트',
        focus: '한지, 코튼 페이퍼, 바리타 인화지 매칭',
        description: '이미지의 정서와 가장 잘 어울리는 종이의 텍스처와 무게감을 선정하는 피그먼트 인화 기법.',
        practicalWork: '테스트 프린트 3종 비교 및 컬러 프로파일링'
      },
      {
        week: 6,
        title: '아티스트 스테이트먼트 완성',
        focus: '작품의 철학을 설명하는 정제된 글쓰기',
        description: '이미지와 글이 상호 보완하는 단단한 작가 노트를 작성하고 영문 요약본 다듬기.',
        practicalWork: '작가 노트 500자 완성 및 피어 리뷰'
      },
      {
        week: 7,
        title: '전시 공간 연출과 시퀀싱',
        focus: '벽면 레이아웃, 프레임 선택, 조명 각도',
        description: '작품의 배치 순서와 공간의 호흡에 따라 관람자의 시선 이동을 유도하는 갤러리 큐레이션.',
        practicalWork: '서일 스페이스 전시벽면 3D/모형 시뮬레이션'
      },
      {
        week: 8,
        title: '파이널 포트폴리오 리뷰 & 갤러리 프리뷰',
        focus: '10~15점 완성작 발표 및 아카이빙',
        description: '완성된 시리즈 포트폴리오를 대형 모니터 및 프린트로 발표하고 수료 기념 갤러리 파티 진행.',
        practicalWork: '포트폴리오 북 바인딩 완성 및 최종 심사'
      }
    ]
  },
  {
    id: 'class-03',
    code: 'EDU-03',
    badgeNumber: '03. Class',
    title: '디지털 암실과 시네마틱 컬러 그레이딩',
    titleEn: 'Digital Darkroom & Color Science Mastery',
    subtitle: '원작의 감성을 극대화하는 파스텔 톤 커브와 하이엔드 리터칭',
    shortDesc: 'Capture One & Lightroom을 활용한 정밀한 색채 설계와 질감 구현.',
    fullDesc: '디지털 센서가 담지 못한 아날로그의 부드러움과 온기를 디지털 암실에서 재현합니다. 톤 커브, 색상 휠, 마스킹 기법을 통해 은은한 파스텔 톤과 깊이 있는 섀도우 디테일을 완성합니다.',
    theme: 'cerulean',
    bgColor: '#D8E6F7',
    hoverBgColor: '#BFD6F2',
    accentColor: '#134B82',
    textColor: '#1A1A18',
    badgeTextColor: '#0A3158',
    tag: '테크니컬 & 톤',
    level: '중급 (Intermediate)',
    duration: '6주 (주 1회, 3시간)',
    schedule: '매주 화요일 19:30 - 22:30',
    targetAudience: '자신만의 시그니처 색감을 구축하고 정밀한 인화용 리터칭을 배우고 싶은 분',
    tuition: 460000,
    tuitionDisplay: '460,000원',
    capacity: 8,
    remainingSeats: 4,
    instructor: {
      name: '민경훈',
      role: '디지털 테크니션 & 컬러리스트',
      bio: '보그, 하퍼스 바자 패션 화보 컬러 디렉팅, 하이엔드 커머셜 리터처.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    },
    thumbnail: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80',
    highlights: [
      '서일 아카데미 시그니처 파스텔 톤 프리셋 5종 (XMP/ICC) 제공',
      '캘리브레이션 모니터 1인 1실습 환경 지원',
      '인물 피부톤 정밀 분리 및 자연스러운 질감 보존술',
      'CMYK / RGB 파인아트 인화 프로파일 완벽 가이드'
    ],
    equipmentProvided: ['EIZO 컬러 엣지 모니터', '와콤 인튜어스 프로 타블렛', 'X-Rite i1Display Pro'],
    curriculum: [
      {
        week: 1,
        title: '색채학 기초와 모니터 캘리브레이션',
        focus: 'RGB, HSL, Lab 컬러 스페이스의 원리',
        description: '디스플레이 환경을 표준화하고 감상용과 인쇄용 컬러 매니지먼트의 차이를 명확히 이해.',
        practicalWork: '개인 노트북 및 스튜디오 모니터 정밀 캘리브레이션'
      },
      {
        week: 2,
        title: '톤 커브를 활용한 파스텔 룩 엔지니어링',
        focus: '하이라이트 롤오프와 매트 섀도우',
        description: '블랙 포인트를 부드럽게 들어올리고 하이라이트에 따뜻한 아이보리를 얹는 섬세한 S-커브 조작.',
        practicalWork: '자연광 풍경 사진 파스텔 톤화 실습'
      },
      {
        week: 3,
        title: '색상 분리와 하모니 매칭',
        focus: 'Color Grading Wheel & HSL 정밀 조정',
        description: '보색 대비 대신 유사색(Analogous)의 조화를 통해 눈이 편안한 감성적 분위기 연출.',
        practicalWork: '세이지 그린 & 더스티 로즈 듀오톤 프리셋 제작'
      },
      {
        week: 4,
        title: '인물 피부 톤과 텍스처 보존',
        focus: '주파수 분리 기법(Frequency Separation) & 닷지앤번',
        description: '인위적인 블러 처리를 배제하고 피부 본연의 투명한 질감과 입체감을 살리는 고급 스킨 리터칭.',
        practicalWork: '자연광 인물 프로필 정밀 보정'
      },
      {
        week: 5,
        title: '필름 그레인과 광학 왜곡 시뮬레이션',
        focus: '포트라 400 / 일포드 HP5 질감의 감성적 복원',
        description: '디지털의 차가움을 지우고 아날로그 필름의 입자감과 렌즈 비네팅을 자연스럽게 덧입히는 노하우.',
        practicalWork: '아날로그 룩앤필 3종 비교 마스터링'
      },
      {
        week: 6,
        title: '인쇄용 최종 마스터링 & 아카이빙',
        focus: '소프트 프루핑(Soft Proofing) & 선명도 최적화',
        description: '모니터와 인쇄물 사이의 색상 오차를 최소화하고 대형 출력을 위한 해상도 업스케일링 기술.',
        practicalWork: '최종 작품 파인아트 인화 및 색상 매칭 검수'
      }
    ]
  },
  {
    id: 'class-04',
    code: 'EDU-04',
    badgeNumber: '04. Class',
    title: '인물과 공간의 공명',
    titleEn: 'Portrait & Spatial Narrative',
    subtitle: '피사체와의 정서적 교감, 그리고 건축적 공간이 빚어내는 무드',
    shortDesc: '인물의 내면을 이끌어내는 디렉팅과 공간의 빛을 포착하는 포트레이트.',
    fullDesc: '단순한 포즈 지시를 넘어, 공간과 피사체가 하나의 서사를 형성하도록 호흡을 맞춥니다. 삼청동 한옥의 담백한 구조와 자연광을 배경으로 가장 진솔한 표정과 태도를 기록합니다.',
    theme: 'sand',
    bgColor: '#F8E5CE',
    hoverBgColor: '#F4D7B5',
    accentColor: '#945214',
    textColor: '#1A1A18',
    badgeTextColor: '#693406',
    tag: '인물 & 공간',
    level: '중급 (Intermediate)',
    duration: '6주 (주 1회, 3시간)',
    schedule: '매주 일요일 14:00 - 17:00',
    targetAudience: '인물 촬영 시 어색함을 극복하고 공간과 어우러지는 화보/프로필을 찍고 싶은 분',
    tuition: 490000,
    tuitionDisplay: '490,000원',
    capacity: 6,
    remainingSeats: 1,
    instructor: {
      name: '송지우',
      role: '에디토리얼 포토그래퍼',
      bio: '킨포크, 모노클 코리아 기고, 아티스트 프로필 전문 포토그래퍼.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
    },
    thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    highlights: [
      '전문 모델 초청 1:1 실습 3회 (자연광 실내 & 야외 한옥)',
      '대화형 디렉팅 기법을 통한 자연스러운 표정 유도술',
      '공간의 선과 면을 활용한 건축적 포트레이트 구도법',
      '미니멀 룩북 에디토리얼 레이아웃 제작 실습'
    ],
    equipmentProvided: ['휴대용 소프트박스', '자연광 패널', '프로포토 B10X 조명 키트'],
    curriculum: [
      {
        week: 1,
        title: '피사체와의 라포(Rapport) 형성',
        focus: '촬영 전 대화와 무드 조성의 기술',
        description: '카메라 앞의 긴장을 풀고 피사체 본연의 매력을 발견하는 인터뷰형 디렉팅.',
        practicalWork: '동료 수강생 상호 5분 프로필 촬영 및 피드백'
      },
      {
        week: 2,
        title: '공간의 건축적 요소와 프레이밍',
        focus: '벽면, 창문, 그림자의 기하학적 배치',
        description: '인물을 공간의 부속물이 아닌 공간과 대화하는 주체로 배치하는 조형적 테크닉.',
        practicalWork: '서일 스페이스 한옥 회랑 실전 촬영'
      },
      {
        week: 3,
        title: '자연광 인물 라이팅의 모든 것',
        focus: '탑 라이트의 극복과 사이드 라이트의 감성',
        description: '날씨와 시간에 구애받지 않고 반사판과 커튼을 이용해 완벽한 빛을 세팅하는 방법.',
        practicalWork: '창가 역광 실루엣 및 부드러운 하프 섀도우 촬영'
      },
      {
        week: 4,
        title: '소품과 의상의 톤온톤 큐레이션',
        focus: '스타일링과 색채 밸런스의 일치',
        description: '파스텔 톤 배경에 어울리는 린넨, 니트 등 텍스처 의상과 미니멀 소품 매칭.',
        practicalWork: '전문 모델 초청 에디토리얼 화보 실습'
      },
      {
        week: 5,
        title: '포트레이트 선별과 시퀀스 편집',
        focus: '수백 장 중 1장을 골라내는 큐레이터의 안목',
        description: '미세한 눈빛과 손끝의 각도 차이를 분별하고 6장으로 완결되는 스토리보드 구성.',
        practicalWork: '촬영본 셀렉션 및 파스텔 톤 컬러링'
      },
      {
        week: 6,
        title: '에디토리얼 매거진 레이아웃 & 전시',
        focus: '2페이지 스프레드 디자인과 완성본 인화',
        description: '인디 매거진 스타일의 타이포그래피와 사진을 배치하여 나만의 포트레이트 북 완성.',
        practicalWork: 'A4 에디토리얼 북 프리뷰 및 평가'
      }
    ]
  },
  {
    id: 'class-05',
    code: 'EDU-05',
    badgeNumber: '05. Class',
    title: '정예 작가 멘토십 & 데뷔 포트폴리오',
    titleEn: 'Master Mentorship & Artist Debut Program',
    subtitle: '개인전 개최와 미술관 아카이빙을 위한 12주 프라이빗 인텐시브',
    shortDesc: '소수 정예(최대 4인) 전담 멘토링, 삼청동 서일 스페이스 데뷔전 보장.',
    fullDesc: '단순한 취미를 넘어 전문 현대 사진 작가로 도약하기 위한 올인원 엑셀러레이팅 과정입니다. 12주간 기획, 제작, 프린트 감리, 도록 디자인, 전시장 설치, 언론 홍보까지 실전 전시의 전 과정을 총괄 디렉팅합니다.',
    theme: 'lavender',
    bgColor: '#E7D7F5',
    hoverBgColor: '#D9C1F0',
    accentColor: '#5C1D8D',
    textColor: '#1A1A18',
    badgeTextColor: '#3E0E63',
    tag: '작가 데뷔 & 전시',
    level: '심화/마스터 (Advanced)',
    duration: '12주 (주 1회, 4시간 + 1:1 무제한)',
    schedule: '매주 토요일 15:00 - 19:00 (전담 매칭)',
    targetAudience: '상업 갤러리 전시 및 정식 작가 데뷔를 희망하는 실력파 창작자',
    tuition: 1200000,
    tuitionDisplay: '1,200,000원',
    capacity: 4,
    remainingSeats: 1,
    instructor: {
      name: '윤서일 & 한예린',
      role: '총괄 디렉터단 & 초청 갤러리스트',
      bio: '국내외 유수 갤러리 협업 및 다수 신진 작가 발굴 큐레이터팀.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    },
    thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80',
    highlights: [
      '삼청동 서il 스페이스 2주간 정식 데뷔 기획전 지원 (대관료 전액 지원)',
      'ISBN 공식 등록 정식 파인아트 도록 제작 (100부 기본 지원)',
      '미술 전문지 보도자료 배포 및 오프닝 리셉션 케이터링',
      '국내외 아트페어 출품 및 컬렉터 세일즈 네트워크 연결'
    ],
    equipmentProvided: ['개인 암실/디지털 작업실 24시간 이용권', '뮤지엄급 피그먼트 인화 지원', '프레임 제작 할인 제휴'],
    curriculum: [
      {
        week: 1,
        title: '작가적 아이덴티티와 포지셔닝',
        focus: '작품 세계의 독창성과 시장성 분석',
        description: '개인의 기질과 작업 철학을 심층 진단하고 차별화된 포지셔닝 전략 수립.',
        practicalWork: '포트폴리오 전수 진단 및 12주 마일스톤 확정'
      },
      {
        week: 2,
        title: '전시 주제 정의 및 시놉시스 수립',
        focus: '메인 테마, 서브 테마, 전시 가제 선정',
        description: '전시의 인문학적·미학적 배경을 공고히 하는 연구 조사와 기획서 작성.',
        practicalWork: '전시 기획 제안서 및 리서치 자료집 제출'
      },
      {
        week: 3,
        title: '집중 슛 1단계: 코어 피스(Core Piece) 제작',
        focus: '전시의 중심을 잡아줄 대표 대작 3점 촬영',
        description: '압도적인 조형미와 색감을 갖춘 메인 작품에 대한 현장 멘토링.',
        practicalWork: '현장 동행 멘토링 및 실시간 크리틱'
      },
      {
        week: 4,
        title: '집중 슛 2단계: 서브 시퀀스 확장',
        focus: '서사를 풍성하게 채우는 브릿지 컷 촬영',
        description: '대작과 호흡을 맞추는 중·소형 작품군 구성 및 다변화.',
        practicalWork: '총 30점 1차 러프 셀렉션'
      },
      {
        week: 5,
        title: '중간 심사: 외부 갤러리스트 초빙 리뷰',
        focus: '상업성과 예술성의 균형 평가',
        description: '유명 갤러리 큐레이터 2인을 초빙한 비공개 블라인드 리뷰.',
        practicalWork: 'A2 실물 인화 크리틱 및 최종 15점 선정'
      },
      {
        week: 6,
        title: '하이엔드 피그먼트 프린팅 & 감리',
        focus: '인화지 매칭 및 인쇄소 현장 감리',
        description: 'Hahnemühle 코튼지 인화 및 프로파일 캘리브레이션.',
        practicalWork: '인화소 동행 감리 및 샘플 교정'
      },
      {
        week: 7,
        title: '액자 프레이밍 & 뮤지엄 글래스 선정',
        focus: '원목 프레임, 띄움 액자, 무반사 유리',
        description: '작품의 보존성과 시각적 품격을 높이는 최상급 프레이밍 공정.',
        practicalWork: '표구사 발주 및 마운팅 검수'
      },
      {
        week: 8,
        title: '도록 북 디자인 & 글쓰기',
        focus: '에디토리얼 디자이너와 협업',
        description: 'ISBN 등록 파인아트 도록 표지 디자인, 내지 레이아웃, 평론 글 감수.',
        practicalWork: '도록 가제본 검수 및 인쇄 승인'
      },
      {
        week: 9,
        title: '전시장 도면 설계 및 공간 큐레이션',
        focus: '동선, 조도, 캡션 위치, 입구 벽면 연출',
        description: '삼청동 서일 스페이스 실측 도면에 기반한 1:1 공간 배치 계획.',
        practicalWork: '전시 공간 렌더링 및 조명 플랜 확정'
      },
      {
        week: 10,
        title: '보도자료 배포 및 온/오프라인 홍보',
        focus: '미디어 킷, 프레스 릴리즈, VIP 초청장',
        description: '문화예술 전문 기자 및 컬렉터 대상 초청장 발송과 SNS 캠페인 전개.',
        practicalWork: '보도자료 배포 및 온라인 티켓팅 오픈'
      },
      {
        week: 11,
        title: '전시장 디스플레이 & 조명 세팅',
        focus: '작품 수평 레벨링, 스팟 조명 켈빈값 세팅',
        description: '전문 설치팀과 함께 작품을 벽면에 설치하고 조도 정밀 조율.',
        practicalWork: '실전 전시장 작품 설치 및 완벽 마감'
      },
      {
        week: 12,
        title: '오프닝 리셉션 & 공식 데뷔전 개막',
        focus: '아티스트 토크, 컬렉터 미팅, 도슨트 투어',
        description: '공식 전시 오픈 및 오프닝 파티. 정식 사진 작가로서의 첫 발걸음 축하.',
        practicalWork: '오프닝 아티스트 토크 진행 및 전시 관람객 응대'
      }
    ]
  }
];

export const EXHIBITIONS_DATA: ExhibitionItem[] = [
  {
    id: 'exhibit-01',
    title: '침묵의 빛 (Silent Luminance)',
    titleEn: 'Silent Luminance: Pale Monochromes & Natural Glow',
    artist: '윤서일',
    artistEn: 'Seoil Yoon',
    artistBio: '서일아카데미 디렉터. 정적인 공간과 자연광의 부드러운 스며듦을 탐구하는 사진가.',
    period: '2026. 08. 01 — 2026. 09. 30',
    location: '서일 스페이스 본관 1-2F (삼청동)',
    status: 'current',
    statusLabel: '현재 전시 (Now On View)',
    category: 'Fine Art',
    coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85',
    aspectRatio: 'aspect-[4/5]',
    artistStatement: '빛은 소리를 내지 않고 가장 낮은 곳까지 스며듭니다. 사물과 벽면 사이, 찰나의 공기 중에 머무는 파스텔 톤의 온기는 우리가 지나쳐버린 침묵의 언어를 속삭입니다. 이 작업은 3년간 삼청동과 한옥의 새벽빛을 관찰하며 기록한 빛의 단상들입니다.',
    curatorNote: '선명한 대비 대신 파스텔 톤의 완만한 명도 그라데이션을 통해 시각적 휴식과 깊은 명상을 유도하는 전시입니다.',
    details: {
      year: '2025-2026',
      camera: 'Hasselblad 907X 50C',
      lens: 'XCD 45mm f/4 P',
      filmOrSensor: 'Medium Format CMOS (50MP)',
      location: '서울 삼청동 & 안동 한옥',
      dimensions: '120 × 90 cm',
      edition: 'Ed. 5 + 2 AP'
    },
    exhibitionRoom: '1관 (Main Pavilion)',
    entryFee: '무료 관람 (네이버/웹 사전 예약 권장)',
    galleryHours: '화 — 일요일 11:00 — 19:00 (월요일 휴관)'
  },
  {
    id: 'exhibit-02',
    title: '기억의 유연성 (Elastic Memory)',
    titleEn: 'Elastic Memory: Tactile Landscapes of Mind',
    artist: '한예린',
    artistEn: 'Yerin Han',
    artistBio: '런던 RCA 출신 시각예술가. 필름의 질감과 유년기 기억의 파편을 엮어내는 작업을 이어오고 있다.',
    period: '2026. 10. 10 — 2026. 11. 20',
    location: '서일 스페이스 갤러리 A (삼청동)',
    status: 'upcoming',
    statusLabel: '예정 전시 (Upcoming)',
    category: 'Experimental',
    coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=85',
    aspectRatio: 'aspect-[1/1]',
    artistStatement: '기억은 고정된 화석이 아니라, 빛과 시간에 따라 늘어나고 줄어드는 유연한 천과 같습니다. 중형 필름의 거친 입자감과 은염 인화의 온기 속에서 바래어가는 감각들을 다시 불러옵니다.',
    curatorNote: '필름 인화지와 실크 스크린을 교차시킨 복합 매체 전시로, 촉각적인 감수성을 자극합니다.',
    details: {
      year: '2026',
      camera: 'Mamiya 7 II',
      lens: '80mm f/4',
      filmOrSensor: 'Kodak Portra 160 (120 Film)',
      location: '제주 비양도 & 강원도 태백',
      dimensions: '80 × 80 cm',
      edition: 'Ed. 7 + 1 AP'
    },
    exhibitionRoom: '갤러리 A (Light Hall)',
    entryFee: '성인 5,000원 (도록 포함권 15,000원)',
    galleryHours: '화 — 일요일 11:00 — 19:00'
  },
  {
    id: 'exhibit-03',
    title: '머무는 여백 (Residing Emptiness)',
    titleEn: 'Residing Emptiness: Architectural Geometry',
    artist: '강도현',
    artistEn: 'Dohyun Kang',
    artistBio: '건축 사진가이자 서일 아카데미 멘토십 1기 작가.',
    period: '2026. 05. 01 — 2026. 06. 15',
    location: '서일 스페이스 아카이브 룸',
    status: 'archive',
    statusLabel: '아카이브 (Past Exhibition)',
    category: 'Spatial & Architecture',
    coverImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=85',
    aspectRatio: 'aspect-[16/10]',
    artistStatement: '건축에서 방과 방 사이, 창문과 문설주 사이의 비어있는 공간이야말로 인간의 사유가 숨 쉴 수 있는 장소입니다. 선과 면이 만나는 접점에서 파스텔빛 그림자를 포착했습니다.',
    curatorNote: '미니멀한 직선과 부드러운 빛의 조화가 돋보인 건축 사진 프로젝트.',
    details: {
      year: '2025',
      camera: 'Leica SL2',
      lens: 'Super-Vario-Elmar-SL 16-35mm',
      filmOrSensor: 'Full Frame CMOS (47MP)',
      location: '교토 & 서울 종로구',
      dimensions: '150 × 100 cm',
      edition: 'Ed. 3 + 1 AP'
    },
    exhibitionRoom: '아카이브 룸 (B1)',
    entryFee: '무료 관람',
    galleryHours: '아카이브 온라인 열람 가능'
  },
  {
    id: 'exhibit-04',
    title: '시선 2025: 첫 숨 (The First Breath)',
    titleEn: 'The First Breath: 2025 Graduate Showcase',
    artist: '서일 멘토십 3기 연합 (김서연 외 3인)',
    artistEn: 'Seoil Master Class 3rd Cohort',
    artistBio: '12주간의 멘토십을 거쳐 첫 데뷔를 치른 4인의 신진 작가 그룹.',
    period: '2025. 12. 10 — 2025. 12. 30',
    location: '서일 스페이스 전관',
    status: 'graduate',
    statusLabel: '수강생 특별전 (Graduate Series)',
    category: 'Fine Art',
    coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85',
    aspectRatio: 'aspect-[3/4]',
    artistStatement: '개인의 내면을 정직하게 마주한 4개의 서로 다른 시선이 하나의 공간에서 교차합니다. 입문에서 데뷔까지, 치열하게 다듬어낸 첫 예술적 숨결입니다.',
    curatorNote: '국내 주요 갤러리스트 12인이 참관하여 8개 작품이 현장에서 프라이빗 컬렉팅되었습니다.',
    details: {
      year: '2025',
      camera: 'Various (Leica, Hasselblad, Sony)',
      lens: 'Prime Lenses',
      filmOrSensor: 'Hahnemühle Photo Rag 308g',
      location: '서울 서일 스페이스',
      dimensions: '가변 크기',
      edition: '각 Ed. 5'
    },
    exhibitionRoom: '전관 (1F - 2F)',
    entryFee: '무료 관람',
    galleryHours: '상설 디지털 아카이브'
  },
  {
    id: 'exhibit-05',
    title: '온기의 형상 (Shapes of Warmth)',
    titleEn: 'Shapes of Warmth: Tactile Still Life Series',
    artist: '이수민',
    artistEn: 'Sumin Lee',
    artistBio: '정물 및 질감 연구가. 파스텔 톤 세라믹과 자연물의 정적인 배치를 연구.',
    period: '2026. 07. 01 — 2026. 07. 25',
    location: '서일 스페이스 갤러리 B',
    status: 'archive',
    statusLabel: '아카이브 (Past Exhibition)',
    category: 'Fine Art',
    coverImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=85',
    aspectRatio: 'aspect-[4/5]',
    artistStatement: '흙으로 빚은 도자기의 불완전한 곡선과 그 위로 드리우는 부드러운 빛의 포옹. 사물이 지닌 침묵 속에서 온기를 발견하는 시간.',
    curatorNote: '따뜻한 아이보리와 세이지 컬러의 조화가 극대화된 정물 파인아트 시리즈.',
    details: {
      year: '2026',
      camera: 'Fujifilm GFX 100 II',
      lens: 'GF 110mm f/2 R LM WR',
      filmOrSensor: 'Medium Format Sensor (102MP)',
      location: '경기도 이천 도예 스튜디오',
      dimensions: '100 × 80 cm',
      edition: 'Ed. 5'
    },
    exhibitionRoom: '갤러리 B',
    entryFee: '무료 관람',
    galleryHours: '기록 아카이브 제공'
  },
  {
    id: 'exhibit-06',
    title: '서쪽 창의 오후 (Afternoon by the West Window)',
    titleEn: 'Afternoon by the West Window: Portrait Studies',
    artist: '송지우',
    artistEn: 'Jiwoo Song',
    artistBio: '서일아카데미 에디토리얼 디렉터. 빛과 인물의 조용한 서사를 엮는다.',
    period: '2026. 11. 25 — 2026. 12. 31',
    location: '서일 스페이스 1F',
    status: 'upcoming',
    statusLabel: '예정 전시 (Upcoming)',
    category: 'Portraiture',
    coverImage: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=85',
    aspectRatio: 'aspect-[3/4]',
    artistStatement: '해질녘 서쪽 창문을 통해 들어오는 붉고 부드러운 사광은 인물의 표정 위에 가장 진솔한 감정의 굴곡을 그려냅니다.',
    curatorNote: '인물과 공간의 유기적 호흡을 담아낸 20점의 포트레이트 연작.',
    details: {
      year: '2026',
      camera: 'Canon EOS R5 C',
      lens: 'RF 50mm f/1.2 L USM',
      filmOrSensor: 'Full Frame CMOS (45MP)',
      location: '서울 삼청동 서일 스페이스 2호실',
      dimensions: '90 × 60 cm',
      edition: 'Ed. 5 + 1 AP'
    },
    exhibitionRoom: '1F 메인 홀',
    entryFee: '무료 (사전 예약제)',
    galleryHours: '화 — 일요일 11:00 — 19:00'
  }
];

export const CONSULTING_PACKAGES: ConsultingPackage[] = [
  {
    id: 'consult-01',
    code: 'CON-01',
    badgeNumber: '01. Advisory',
    title: '1:1 작가 데뷔 및 포트폴리오 크리틱',
    titleEn: '1:1 Artist Debut & Portfolio Critique',
    subtitle: '개인 창작물의 테마화, 아티스트 스테이트먼트 및 전시 공모전 맞춤 전략',
    description: '수석 큐레이터 및 파인아트 작가가 1:1로 밀착하여 기존 작업물을 전수 분석하고, 상업 갤러리 전시 및 해외 공모전에 통하는 독창적 포트폴리오로 재구성합니다.',
    theme: 'sage',
    bgColor: '#D1EAE0',
    hoverBgColor: '#BFE0D2',
    accentColor: '#185E43',
    badgeTextColor: '#0D4530',
    idealFor: [
      '촬영한 사진은 많으나 하나의 시리즈로 묶는 데 어려움을 겪는 분',
      '국내외 사진 공모전, 레지던시 지원을 앞둔 창작자',
      '상업 갤러리 기획전 및 첫 개인전 포트폴리오 심사가 필요한 분'
    ],
    deliverables: [
      '포트폴리오 심층 분석 리포트 (A4 5페이지 내외)',
      '시리즈 시퀀스 배치표 및 컷 탈락/보강 가이드',
      '국/영문 아티스트 스테이트먼트 1:1 첨삭 및 최종본',
      '추천 갤러리 및 공모전 리스트 매칭 (최대 5곳)'
    ],
    baseSessions: 3,
    basePrice: 450000,
    basePriceDisplay: '450,000원 (기본 3회차 패키지)',
    leadTime: '3주 ~ 5주 소요'
  },
  {
    id: 'consult-02',
    code: 'CON-02',
    badgeNumber: '02. Advisory',
    title: '파인아트 사진집 & 도록 출판 기획',
    titleEn: 'Photobook Publishing & Editorial Direction',
    subtitle: '종이의 물성 선정, 조판 레이아웃, 인쇄 감리까지 독립 사진집 완벽 프로듀싱',
    description: '내 사진을 가장 아름다운 형태의 책으로 탄생시키는 올인원 출판 디렉팅입니다. 제본 방식, 북커버 직물, 내지 인화지 선정부터 ISBN 발급 및 독립서점 입고 네트워크까지 지원합니다.',
    theme: 'rose',
    bgColor: '#FAD6DF',
    hoverBgColor: '#F5BFCF',
    accentColor: '#9B1D45',
    badgeTextColor: '#6E0D2C',
    idealFor: [
      '개인 사진집 또는 전시 공식 도록을 소량/대량 출판하고 싶은 분',
      '디자인 및 인쇄 지식이 부족해 감리와 제작에 불안을 느끼는 작가',
      '독립출판 서점 및 교보/알라딘 유통을 희망하는 창작자'
    ],
    deliverables: [
      '북 디자이너 1:1 매칭 북 레이아웃 & 타이포그래피 시안',
      '지류(Paper) 샘플링 및 인쇄소 현장 동행 감리 (1회)',
      'ISBN 정식 등록 및 국립중앙도서관 납본 대행',
      '초판 50~100부 기준 단가 최적화 견적서 및 제작 공정 관리'
    ],
    baseSessions: 4,
    basePrice: 850000,
    basePriceDisplay: '850,000원 (기본 4회차 + 인쇄 감리)',
    leadTime: '6주 ~ 8주 소요'
  },
  {
    id: 'consult-03',
    code: 'CON-03',
    badgeNumber: '03. Advisory',
    title: '스튜디오 브랜딩 & 비주얼 톤앤매너 디렉팅',
    titleEn: 'Studio Branding & Visual Tone Direction',
    subtitle: '상업/개인 스튜디오의 공간 세팅, 조명 설계 및 고유 컬러 시그니처 정립',
    description: '포토 스튜디오 창업 또는 리뉴얼을 앞둔 포토그래퍼를 위한 종합 솔루션. 삼청동 서일 스페이스의 파스텔톤 공간 미학과 조명 워크플로우 노하우를 바탕으로 시그니처 룩을 구축해 드립니다.',
    theme: 'cerulean',
    bgColor: '#D8E6F7',
    hoverBgColor: '#BFD6F2',
    accentColor: '#134B82',
    badgeTextColor: '#0A3158',
    idealFor: [
      '렌탈 스튜디오, 프로필 스튜디오 창업 예정자',
      '자신만의 독보적인 톤앤매너(색감) 프리셋을 만들어 브랜딩하고 싶은 분',
      '공간 인테리어와 자연광 유입 최적화 설계를 원하는 대표님'
    ],
    deliverables: [
      '공간 실측 기반 자연광/인공조명 배치 가이드 도면',
      '스튜디오 전용 시그니처 파스텔 라이트룸 프리셋 (LUT) 3종 개발',
      '고객 응대 샘플북 포트폴리오 가이드 및 가격 정책 컨설팅',
      '오픈 전 실전 테스트 슛 현장 디렉팅 1회'
    ],
    baseSessions: 5,
    basePrice: 1200000,
    basePriceDisplay: '1,200,000원 (기본 5회차 + 현장 방문)',
    leadTime: '4주 ~ 6주 소요'
  }
];

export const CONSULTING_OPTIONS = [
  { id: 'opt-critique', name: '1:1 정밀 포트폴리오 크리틱', price: 120000, desc: '작품 30점 기준 심층 분석 & 큐레이션' },
  { id: 'opt-statement', name: '아티스트 스테이트먼트 첨삭', price: 90000, desc: '국/영문 작가 노트 및 전시설명문' },
  { id: 'opt-printing', name: '인쇄소/현장 동행 감리 (1회)', price: 150000, desc: '파주/충무로 전문 인쇄소 동행 컬러 감리' },
  { id: 'opt-preset', name: '커스텀 시그니처 톤 프리셋 개발', price: 180000, desc: '개인 맞춤형 XMP/ICC 고대비 프로파일' },
  { id: 'opt-gallery', name: '서일 스페이스 전시 연계 심사', price: 200000, desc: '우수작 삼청동 기획전 우선 대관 검토' },
  { id: 'opt-online', name: '비대면 화상 리뷰 (회당)', price: 70000, desc: 'Zoom/Google Meet 화면 공유 피드백' },
];

export const MENTOR_TIERS = [
  { id: 'director', name: '윤서일 총괄 디렉터', role: 'Director / Artist', multiplier: 1.25, badge: '대표 멘토' },
  { id: 'curator', name: '한예린 수석 큐레이터', role: 'Head Curator', multiplier: 1.15, badge: '전시/출판' },
  { id: 'technician', name: '민경훈 디지털 테크니션', role: 'Color Director', multiplier: 1.0, badge: '색채/보정' },
];

export const FILM_RECIPES: FilmRecipe[] = [
  {
    id: 'recipe-01',
    name: '서일 에메랄드 & 딥 세이지 (Deep Emerald)',
    subtitle: '선명한 자연광과 싱그러운 숲의 짙은 녹음 톤',
    description: '하이라이트에 선명한 웜 아이보리를 입히고 섀도우를 짙고 맑은 포레스트 에메랄드로 정돈하여 깊은 입체감과 시각적 몰입감을 선사합니다.',
    palette: ['#FBF9F5', '#D1EAE0', '#63B896', '#185E43', '#0D4530'],
    toneParameters: {
      temperature: '+4 (Warm)',
      tint: '-6 (Deep Emerald Tint)',
      contrast: '+12 (Punchy)',
      highlights: '-15 (Balanced)',
      shadows: '+20 (Deep Rich Shadow)',
      filmGrain: 'Fine 15%'
    },
    sampleImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    moodTag: '자연광 · 짙은 녹음 · 한옥'
  },
  {
    id: 'recipe-02',
    name: '딥 카민 & 베리 와인 (Carmine Wine)',
    subtitle: '해질녘 짙은 노을과 진한 베리 컬러의 클래식 서사',
    description: '섀도우에 고밀도 루비 카민과 와인의 깊은 뉘앙스를 입혀 시선을 사로잡는 강렬하고 서정적인 인물 및 에디토리얼 레시피.',
    palette: ['#FAF6F4', '#FAD6DF', '#E56D8D', '#9B1D45', '#4A081D'],
    toneParameters: {
      temperature: '+10 (Sunset Warmth)',
      tint: '+10 (Vibrant Magenta)',
      contrast: '+15 (Vivid Narrative)',
      highlights: '-12 (Controlled)',
      shadows: '+18 (Rich Velvet)',
      filmGrain: 'Medium 20%'
    },
    sampleImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    moodTag: '인물 · 짙은 노을 · 시네마틱'
  },
  {
    id: 'recipe-03',
    name: '프러시안 마린 사파이어 (Prussian Marine)',
    subtitle: '짙푸른 새벽 공기와 모던 건축의 선명한 대비',
    description: '깊은 프러시안 블루와 선명한 스카이 톤의 높은 명도 대비로 현대 건축의 정밀한 선과 도회적인 조형미를 강조합니다.',
    palette: ['#F7F9FB', '#D8E6F7', '#5E9CE0', '#134B82', '#0A2644'],
    toneParameters: {
      temperature: '-10 (Deep Sapphire)',
      tint: '+4 (Vivid Clarity)',
      contrast: '+20 (High Definition)',
      highlights: '-8 (Sharp)',
      shadows: '+12 (Deep Navy Shadow)',
      filmGrain: 'Ultra-Fine 8%'
    },
    sampleImage: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    moodTag: '건축 · 공간 · 사파이어'
  }
];

export const SPACE_FACILITIES: SpaceFacility[] = [
  {
    id: 'space-01',
    name: '1F 메인 갤러리 & 살롱',
    nameEn: 'Main Gallery & Art Salon',
    description: '자연광이 쏟아지는 삼청동 특유의 높은 층고와 미니멀 오프화이트 벽면. 기획전 및 아티스트 토크가 열리는 열린 공간입니다.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    details: ['120m² 규모', 'Hasselblad/Leica 전용 조명 레일', '티 & 살롱 라운지']
  },
  {
    id: 'space-02',
    name: '2F 파인아트 암실 & 디지털 랩',
    nameEn: 'Fine Art Darkroom & Digital Lab',
    description: 'EIZO 캘리브레이션 랩과 에디슨 램프 암실이 공존하는 공간. 전통 흑백 은염 인화와 하이엔드 피그먼트 프린팅이 가능합니다.',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&q=80',
    details: ['Epson SureColor P9000 대형 플로터', 'Beseler 확대기 4대', '1인 1캘리브레이터']
  },
  {
    id: 'space-03',
    name: '한옥 회랑 자연광 스튜디오',
    nameEn: 'Hanok Courtyard Natural Light Studio',
    description: '한국 전통 한옥의 처마와 창살을 통해 여과된 가장 아름다운 자연광을 활용할 수 있는 야외 겸 실내 포트레이트 스튜디오입니다.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
    details: ['동서향 자연광 유입', '계절별 전통 식재 정원', '이동식 무반사 가벽']
  }
];
