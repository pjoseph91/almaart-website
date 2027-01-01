export type Concert = {
  id: string;
  iso: string;
  time: string;
  placeShort: string;
  title: string;
  subtitle?: string;
  tags: string[];
  date: string;
  place: string;
  cast: string;
  program: string[];
  note: string;
  poster: string;
  posterAlt: string;
  programImg: string;
  programAlt: string;
};

export const concerts: Concert[] = [
  {
    id: 'concert-2027-01-03',
    iso: '2027-01-03',
    time: '오후 2시',
    placeShort: '실비아홀',
    title: '김수연의 클래식포유',
    subtitle: '설레임, 다시 희망',
    tags: ['상설공연', '전석 무료'],
    date: '2027년 1월 3일(일) 오후 2시',
    place: '가톨릭문화원 아트센터 실비아홀',
    cast: '바이올린 이영표 · 피아노 김지혜',
    program: [
      'Bach | Partita no.2 Chaconne',
      'Mozart | Violin Sonata KV 301',
      'Ysaÿe | Sonata No.3 Ballade',
    ],
    note: '오후 2시 미사 후 공연이 시작됩니다.',
    poster: '/images/upcoming-2027-01-03-poster.webp',
    posterAlt: '김수연의 클래식포유 포스터',
    programImg: '/images/upcoming-2027-01-03-program.webp',
    programAlt: '김수연의 클래식포유 프로그램',
  },
  {
    id: 'concert-2027-01-10',
    iso: '2027-01-10',
    time: '오후 2시',
    placeShort: '실비아홀',
    title: '겨울, 불꽃을 품은 세 개의 선율',
    subtitle: '',
    tags: ['특별 연주회', '전석 무료'],
    date: '2027년 1월 10일(일) 오후 2시',
    place: '가톨릭문화원 아트센터 실비아홀',
    cast: '바이올린 지미 장 · 첼로 크리스토퍼 황 · 피아노 주희정',
    program: [
      'Beethoven | Piano Trio in Eb major op.1 no.1',
      'Mendelssohn | Piano Trio no.2 in C minor op.66',
      'Piazzolla | Invierno Porteño',
    ],
    note: '오후 2시 미사 후 공연이 시작됩니다.',
    poster: '/images/upcoming-2027-01-10-poster.webp',
    posterAlt: '겨울, 불꽃을 품은 세 개의 선율 포스터',
    programImg: '/images/upcoming-2027-01-10-program.webp',
    programAlt: '겨울, 불꽃을 품은 세 개의 선율 프로그램',
  },
  {
    id: 'concert-2027-01-17',
    iso: '2027-01-17',
    time: '오후 3시~4시',
    placeShort: '가톨릭문화원',
    title: '류지현 아나운서의 토크콘서트',
    subtitle: '대화가 필요한 순간 — 마음을 잇고 삶을 채우는 소통',
    tags: ['특별 강연'],
    date: '2027년 1월 17일(일) 오후 3시~4시',
    place: '가톨릭문화원',
    cast: '류지현 안나 (아나운서 · 스피치 & 커뮤니케이션 전문가)',
    program: [
      '달라지는 관계와 대화의 의미',
      '말과 침묵 사이에 담긴 마음',
      '디지털 시대, 더 소중해지는 인간적 소통의 가치',
      '경청과 공감, 사랑으로 관계와 삶을 채우는 지혜',
    ],
    note: '강연은 오후 3시부터 4시까지 진행됩니다.',
    poster: '/images/upcoming-2027-01-17-poster.webp',
    posterAlt: '류지현 아나운서의 토크콘서트 포스터',
    programImg: '/images/upcoming-2027-01-17-back.webp',
    programAlt: '대화가 필요한 순간 — 마음을 잇고 삶을 채우는 소통 강연 소개',
  },
];
