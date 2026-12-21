// 사이트의 모든 문구·연락처·링크·이미지 경로를 이 파일 한 곳에서 관리한다.
// [확인 필요] 자리표시도 이 파일 안에만 둔다.

const PHONE = '0507-1334-2577'
const PHONE_DIGITS = PHONE.replace(/-/g, '')
const SMS_BODY = '[누수·배관 문의]\n지역: \n증상: \n(물 새는 곳 사진을 함께 보내주세요.)'

export const SITE = {
  naverVerification: '26ab69932b97b1adb630c89c97626be2f5df695a',
  url: 'https://okhome.co.kr',
  brand: '오케이 누수·배관',
  brandSub: '누수탐지 · 배관공사 · 집수리',
  legalName: '오케이집수리',
  bizNumber: '704-74-00501',
  phone: PHONE,
  telHref: `tel:${PHONE_DIGITS}`,
  // iOS·안드로이드 모두 본문이 채워지도록 ?&body= 형식을 쓴다.
  smsHref: `sms:${PHONE_DIGITS}?&body=${encodeURIComponent(SMS_BODY)}`,
  hours: '07:00–22:00',
  open: '연중무휴',
  areas: ['양주', '포천', '의정부', '동두천'],
  blog: 'https://blog.naver.com/ok_homemaster',
  title: '오케이 누수·배관 | 양주·포천·의정부·동두천 누수탐지·배관공사',
  description:
    '양주·포천·의정부·동두천 누수탐지, 난방배관·분배기, 온수기 설비. 벽 깨기 전에 새는 곳부터 찾고, 몰탈 미장 마감까지 직접 합니다. 못 찾으면 0원. 07:00–22:00 연중무휴.',
}

export const NAV = [
  { label: '서비스', href: '#services' },
  { label: '사례', href: '#cases' },
  { label: 'FAQ', href: '#faq' },
]

export const HERO = {
  label: '양주 · 포천 · 의정부 · 동두천 누수탐지',
  // 제목은 줄 단위로 나누고, highlight는 형광펜이 그어질 부분이다.
  titleLines: [
    { text: '물 새는 곳,' },
    { before: '', highlight: '벽 깨기 전에', after: ' 먼저 찾습니다.' },
  ],
  titlePlain: '물 새는 곳, 벽 깨기 전에 먼저 찾습니다.',
  sub: '누수탐지부터 배관, 미장 마감까지 직접 끝냅니다.',
  ctaCall: '오늘 방문 되는지 전화로 확인',
  ctaSms: '물 새는 사진 문자로 보내기',
  micro: '통화가 어려우면 사진만 먼저 보내주세요.',
  band: [
    { icon: 'clock', strong: '07:00–22:00', text: '상담·출동' },
    { icon: 'calendar', strong: '연중무휴', text: '주말·공휴일도' },
    { icon: 'map', strong: '4개 시 출장', text: '양주 · 포천 · 의정부 · 동두천' },
    { icon: 'zero', strong: '못 찾으면 0원', text: '누수 원인 미발견 시' },
  ],
  marker: 'LEAK POINT',
  // 영상·포스터가 준비되면 mediaReady를 true로 바꾼다. (images.md V1·V2, 1·2번)
  mediaReady: true,
  video: {
    desktop: { mp4: '/video/hero.mp4', webm: '/video/hero.webm' },
    mobile: { mp4: '/video/hero-mobile.mp4', webm: '/video/hero-mobile.webm' },
    poster: '/images/hero-poster.webp',
    posterMobile: '/images/hero-poster-mobile.webp',
  },
  // 영상 준비 전 임시 배경 (기존 사진, 작업복 글자 없음)
  tempStill: '/images/service-1.webp',
  placeholder: '히어로 영상 자리 · 16:9 hero.mp4 / 모바일 9:16 · images.md V1·V2 참고',
}

export const MOBILE_BAR = {
  call: '전화하기',
  sms: '사진 문자',
}

export const PROBLEM = {
  title: ['이런 연락 받고', '급하게 찾으셨죠?'],
  items: [
    '아랫집 천장에 물이 샌대요.',
    '벽이랑 바닥, 크게 뜯을까 걱정돼요.',
    '원인 못 찾고 출장비만 날릴까 봐요.',
    '보험 서류까지 챙기려니 막막해요.',
  ],
  note: '하나라도 해당되면, 아래부터 보세요.',
  // 배경 이미지가 준비되면 ready를 true로 (images.md 3·4번)
  ready: true,
  image: '/images/problem-bg.webp',
  imageMobile: '/images/problem-bg-mobile.webp',
  tempStill: '/images/case-11.webp',
  placeholder: '배경 이미지 자리 · problem-bg.webp 16:9 / 모바일 9:16 · images.md 3·4번',
}

export const STRENGTHS = {
  title: ['깨기 전에 찾고,', '마감까지 직접 합니다.'],
  diagramLabels: {
    sensor: '청음 탐지',
    leak: '누수 지점',
    open: '필요한 만큼만 개방',
    mortar: '몰탈 미장 마감',
    faucet: '수전·변기',
  },
  items: [
    { no: '01', title: '찾고 나서 깹니다.', text: '장비로 새는 지점부터 찾아, 뜯는 범위를 줄여요.' },
    { no: '02', title: '마감까지 직접 합니다.', text: '배관 수리 뒤 몰탈 미장, 수전·변기까지 한 번에요.' },
    { no: '03', title: '저녁·주말에도 갑니다.', text: '07:00–22:00, 1년 내내 쉬는 날 없이 운영해요.' },
  ],
  offer: {
    strong: '못 찾으면 0원',
    title: '누수 원인을 못 찾으면, 비용을 받지 않습니다.',
    text: '찾지도 못하고 출장비만 내는 일은 없어요.',
    cta: '전화로 먼저 물어보기',
  },
}


export const SERVICES = {
  title: '이런 일을 합니다.',
  sub: '물 새는 곳을 찾는 일부터, 고친 뒤 바닥 마감까지 한 번에 맡기실 수 있어요.',
  main: [
    {
      code: 'P-01',
      title: '누수 탐지·수리',
      text: '천장·바닥·벽 속에서 새는 곳을 장비로 찾아 고쳐요.',
      tags: ['아랫집 천장 누수', '보일러실·세탁실 바닥', '겨울철 동파'],
      image: '/images/service-leak.webp',
      alt: '누수 탐지 장비로 바닥 아래 새는 곳을 찾는 모습',
    },
    {
      code: 'P-02',
      title: '난방배관·분배기',
      text: '방이 차갑거나 분배기가 샐 때, 새 배관으로 바꿔요.',
      tags: ['난방배관 신설·교체', '분배기 교체'],
      image: '/images/service-heating.webp',
      alt: '노후 분배기를 새 제품으로 교체한 모습',
    },
    {
      code: 'P-03',
      title: '온수기·수도계량기',
      text: '온수가 안 나오거나 계량기·상수도관을 새로 달 때요.',
      tags: ['온수기 설치', '계량기·상수도관 연장'],
      image: '/images/service-water.webp',
      alt: '새로 설치한 온수기와 배관 연결부',
    },
  ],
  extraTitle: '생활 수리도 같이 해요.',
  extras: [
    { icon: 'faucet', label: '수전' },
    { icon: 'toilet', label: '양변기' },
    { icon: 'basin', label: '세면대' },
    { icon: 'shower', label: '샤워기' },
    { icon: 'spigot', label: '부동전' },
    { icon: 'door', label: '방화문' },
    { icon: 'lock', label: '도어락' },
    { icon: 'pump', label: '펌프' },
    { icon: 'sink', label: '싱크대' },
  ],
  laundry: {
    code: 'P-04',
    title: '디에트르 아파트 세탁실 빨래장 철거',
    text: '양주 옥정 · 파주 운정 · 인천 송도에서 시공했어요.',
    cta: '철거 문의하기',
    image: '/images/service-laundry.webp',
    alt: '디에트르 아파트 세탁실 빨래장을 철거한 모습',
  },
  price: { label: '출장·점검비', value: '[확인 필요: 시작 가격]' },
}

export const CASES = {
  title: '실제로 이렇게 찾았어요.',
  sub: '증상부터 마감까지, 현장에서 한 일을 그대로 보여드려요.',
  steps: ['증상', '원인', '해결'],
  // 사례 사진·내용은 사장님 자료를 받아 채운다 (images.md 9~16번)
  items: [1, 2, 3, 4].map((n) => ({
    no: `CASE 0${n}`,
    place: '[확인 필요: 지역·건물 유형]',
    before: `/images/case-0${n}-before.webp`,
    after: `/images/case-0${n}-after.webp`,
    ready: false,
    symptom: '[확인 필요: 증상 한 줄]',
    cause: '[확인 필요: 찾은 원인 한 줄]',
    fix: '[확인 필요: 해결·마감 한 줄]',
  })),
  galleryTitle: '현장 기록',
  galleryNote: '지금까지 다녀온 현장 사진이에요.',
  gallery: [
  { src: '/images/case-1.webp', tag: '몰탈 미장 마감', place: '양주·의정부·포천·동두천', alt: '양주·의정부·포천·동두천 몰탈 미장 마감 — 새 난방배관 신설과 매끄러운 몰탈 미장 마감' },
  { src: '/images/case-2.webp', tag: '난방 배관', place: '양주·의정부·포천·동두천', alt: '양주·의정부·포천·동두천 난방 배관 — 기존 낡은 XL 파이프, 부식된 와이어메쉬를 전부 걷어내고 새 난방 배관 신설' },
  { src: '/images/case-3.webp', tag: '수전 위치 변경', place: '양주·의정부·포천·동두천', alt: '양주·의정부·포천·동두천 수전 위치 변경 — 샤워 수전 높이를 서서 쓰기 편하게 위로 올리는 위치 변경 공사' },
  { src: '/images/case-4.webp', tag: '분배기 교체', place: '양주·의정부·포천·동두천', alt: '양주·의정부·포천·동두천 분배기 교체 — 누수 위험이 높은 노후 분배기 새 제품으로 교체' },
  { src: '/images/case-5.webp', tag: '상수도관 연장', place: '양주·의정부·포천·동두천', alt: '양주·의정부·포천·동두천 상수도관 연장 — 수도계량기에서부터 집 안 메인 급수 포인트까지 상수도관 연장' },
  { src: '/images/case-6.webp', tag: '수전 교체', place: '포천 호병골', alt: '포천 호병골 수전 교체 — 낡은 세면기 수전을 반짝반짝한 새 제품으로 교체' },
  { src: '/images/case-7.webp', tag: '난방 배관', place: '양주시 단독주택', alt: '양주시 단독주택 난방 배관 — 방, 거실, 세탁실까지 포함된 30평 규모 난방 배관 신설' },
  { src: '/images/case-8.webp', tag: '하수관·수도관', place: '노후 주택 리모델링', alt: '노후 주택 리모델링 하수관·수도관 — 오수, 하수 배관 신설 및 온·냉수 수도배관 구축까지 완벽하게 시공' },
  { src: '/images/case-9.webp', tag: '양변기·소변기', place: '포천시 가산면', alt: '포천시 가산면 양변기·소변기 — 양변기 2개, 세면기 2개, 소변기 1개 설치' },
  { src: '/images/case-10.webp', tag: '수도 배관', place: '신축 건물 배관 증설', alt: '신축 건물 배관 증설 수도 배관 — 주방 싱크대, 세탁실, 화장실 세면대와 양변기 자리까지 신설' },
  { src: '/images/case-11.webp', tag: '누수탐지', place: '양주·의정부·포천·동두천', alt: '양주·의정부·포천·동두천 누수탐지 — 보일러실 옆, 세탁기에 연결된 수전 밑 바닥에서 누수' },
  { src: '/images/case-12.webp', tag: '누수탐지', place: '대학생 기숙사', alt: '대학생 기숙사 누수탐지 — 아래층 전등 위로 물이 떨어지는 누수 탐지 및 수리' },
  { src: '/images/case-13.webp', tag: '디에트르 빨래장 철거', place: '파주 운정 디에트르 아파트', alt: '파주 운정 디에트르 아파트 디에트르 빨래장 철거 — 세탁실 손빨래장 철거' },
  { src: '/images/case-14.webp', tag: '디에트르 빨래장 철거', place: '양주 옥정 디에트르 아파트', alt: '양주 옥정 디에트르 아파트 디에트르 빨래장 철거 — 세탁실 손빨래장 철거' },
  { src: '/images/case-15.webp', tag: '수전 교체', place: '수전 누수 해결', alt: '수전 누수 해결 수전 교체 — 절수 페달 연동형 수전으로 교체' },
  { src: '/images/case-16.webp', tag: '디에트르 빨래장 철거', place: '인천 송도 디에트르 아파트', alt: '인천 송도 디에트르 아파트 디에트르 빨래장 철거 — 세탁실 손빨래장 철거' },
  { src: '/images/case-17.webp', tag: '세면대 설치', place: '구형 아파트', alt: '구형 아파트 세면대 설치 — 반달형 세면기로 교체' },
  { src: '/images/case-18.webp', tag: '샤워 수전 교체', place: '포천 주공', alt: '포천 주공 샤워 수전 교체 — 샤워기 물을 잠가도 새는 오래된 수전 교체' },
  { src: '/images/case-19.webp', tag: '수전 교체', place: '양주시 삼숭동', alt: '양주시 삼숭동 수전 교체 — 밤새 한방울 씩 떨어지는 오래된 수전 교체' },
  { src: '/images/case-20.webp', tag: '누수탐지', place: '누수 지점 찾기', alt: '누수 지점 찾기 누수탐지 — 1층 주차장 천장으로 물이 새는 지점 탐지 및 수리' },
  { src: '/images/case-21.webp', tag: '누수탐지', place: '빌라 3층', alt: '빌라 3층 누수탐지 — 거실 천장 위로 물이 떨어져 4층 세대 누수 탐지 및 수리' },
  { src: '/images/case-22.webp', tag: '디에트르 빨래장 철거', place: '양주시 옥정동', alt: '양주시 옥정동 디에트르 빨래장 철거 — 디에트르 아파트 단톡방에 유명해진 빨래장 철거' },
  { src: '/images/case-23.webp', tag: '양변기 교체', place: '양주시 은현면', alt: '양주시 은현면 양변기 교체 — 겨울철 동파된 양변기 교체' },
  { src: '/images/case-24.webp', tag: '방화문 교체', place: '양주시 구옥', alt: '양주시 구옥 방화문 교체 — 할머니가 사용하기 힘든 뻑뻑한 문을 새 문으로 교체' },
  { src: '/images/case-25.webp', tag: '난방 배관', place: '베란다 확장', alt: '베란다 확장 난방 배관 — 베란다 공간 확장에 따른 난방 배관 연결' },
  { src: '/images/case-26.webp', tag: '부동전 교체', place: '겨울철 동파', alt: '겨울철 동파 부동전 교체 — 동파 문제로 고생하셨던 고객님 댁 부동전 교체' },
  { src: '/images/case-27.webp', tag: '온수기 설치', place: '양주·의정부·포천·동두천', alt: '양주·의정부·포천·동두천 온수기 설치 — 온수 공급이 되지 않았던 고객님댁 온수기 설치' },
  { src: '/images/case-28.webp', tag: '수도계량기·온수기', place: '양주·의정부·포천·동두천', alt: '양주·의정부·포천·동두천 수도계량기·온수기 — 새롭게 수도 계량기를 설치하고 온수기까지 연결' },
  { src: '/images/case-29.webp', tag: '싱크대 설치', place: '양주·의정부·포천·동두천', alt: '양주·의정부·포천·동두천 싱크대 설치 — 기존 싱크대 철거 후, 새 싱크대 설치 및 수도, 하수배관 연결' },
  { src: '/images/case-30.webp', tag: '난방 배관', place: '양주·의정부·포천·동두천', alt: '양주·의정부·포천·동두천 난방 배관 — 기존 배관보다 설치가 간편하고 유지 관리가 용이한 XL 배관 설치' },
  ],
}


// 후기는 당근·숨고 실제 후기 원문 (기존 홈페이지 게재분)
export const REVIEWS = {
  title: '다녀간 집에서 남겨주신 말.',
  feature: {
    quote: '어떤 게 문제인지 정확히 알려주시고 수리 방법도 친절하게 설명해주셨습니다.',
    author: '잔xx님',
    platform: '숨고',
  },
  // 준비되면 ready true (images.md 18번)
  image: { ready: true, src: '/images/review-explain.webp', alt: '작업자가 휴대폰 사진으로 누수 원인을 설명하는 모습', file: 'review-explain.webp · 4:5', desc: '휴대폰 사진으로 원인을 설명하는 손' },
  sourceNote: '당근·숨고에 남겨주신 원문이에요.',
  countLabel: '후기',
  prev: '이전 후기',
  next: '다음 후기',
  items: [
    { author: '루미xx님', platform: '당근', quote: '배관 누수 문제로 문의드렸는데 정말 빠르고 꼼꼼하게 수리해 주셨습니다. 작업 전에 누수 원인과 수리 방향을 친절하게 설명해 주셔서 안심이 되었고, 시공도 군더더기 없이 완벽하게 마무리해 주셨어요. 만족도 200%입니다!! 고민하시는 분들께 강력 추천합니다!!!' },
    { author: '다둥xx님', platform: '당근', quote: '현관 전등이 너무 빨리 나가서 불편해 LED전등으로 교체하고 말발굽도 달아야 해서 연락드렸는데, 전화통화도 너무 친절하게 해주시고 변기도 자꾸 소리가 났었는데 그것도 잡아주셔서 저희 집 불편함이 한번에 해결됐습니당!! 후기 귀찮아서 잘 작성 안 하는데 너무 세심하게 잘해주셔서 감사함에 후기 남겨봅니다 추천드려용:)' },
    { author: '하xx님', platform: '숨고', quote: '이번에 수전 교체를 했는데요. 굉장히 친절하십니다! 가격도 굉장히 합리적이고 시간도 엄청 빠르게 해주셨어요!! 강력추천 드립니다!! 감사합니다!!' },
    { author: '정xx님', platform: '숨고', quote: '셀프 리모델링한다고 수전교체하다가 나사가 풀리지 않아서 숨고 통해서 고수분을 만났습니다. 가격은 전국 최저가입니다. 늦은 시간까지 수전교체, 화장실 청소건 설치 해주셔서 감사합니다. 다음에 고수님께 바로 연락드릴께요. 광고하는 거 아닙니다. 찐고수입니다.' },
    { author: '이xx님', platform: '숨고', quote: '딱딱하지 않고 꼭 친정아버지처럼 이얘기 저얘기 하시면서 작업해 주셨어요. 저희 수전이 흔한 형태는 아니라서 잘되려나 했는데 너무 잘 설치해주셔서 아주 마음이 흡족합니다. 감사해요:)' },
    { author: '잔xx님', platform: '숨고', quote: '미리 전화주셔서 어떤 문제인지 확인하시고, 오셔서도 어떤 게 문제인지 정확히 알려주시고 수리 방법도 친절하게 설명해주셨습니다. 작업 속도도 빨라서 금방 해결되었습니다. 가격도 착해서 좋았습니다. 깔끔하게 잘 처리됐습니다.' },
    { author: '이xx님', platform: '숨고', quote: '문의부터 완료까지 매우 빠르게 진행해 주셨습니다! 친절하시고 빨리 해결해주셔서 다음에도 문제 생기면 도움 청할 것 같네요:)' },
    { author: '강xx님', platform: '숨고', quote: '친절하시고 실력도 좋으십니다. 비용도 아주 합리적이구요~ 아주 완벽히 잘 해결해주셨습니다. 감사합니다.' },
    { author: '김xx님', platform: '숨고', quote: '물폭탄 맞으시면서도 불만 없이 작업해주셨어요. 감사합니다.' },
    { author: '서xx님', platform: '숨고', quote: '빠른 시일 내 방문해주셔서 감사합니다! 정말 친절하세요~!~!~' },
    { author: '이xx님', platform: '숨고', quote: '고수님 꼼꼼하게 잘해주셔서 감사합니다.' },
    { author: '이xx님', platform: '숨고', quote: '고수님 꼼꼼하게 잘해주셔서 감사했습니다.' },
    { author: '박xx님', platform: '숨고', quote: '고수님 친절에 감사하고 만족합니다.' },
    { author: '이xx님', platform: '숨고', quote: '좋은 고수님 만나 기분좋게 편리함을 얻었습니당. 추천 드려요♡♡' },
    { author: '딩다xx님', platform: '당근', quote: '친절하고 가격이 합리적이에요.' },
    { author: '엠디엠xx님', platform: '당근', quote: '빠르게 도와주셔서 해체 잘했습니다!' },
    { author: '사x님', platform: '당근', quote: '수도배관 너무 친절히 잘해주셨습니다. 감사합니다' },
  ],
}

export const MID_CTA = {
  label: 'CALL',
  title: ['통화가 어려우면,', '물 새는 곳 사진부터 보내주세요.'],
  text: '사진을 보고 어떤 작업이 필요한지 먼저 말씀드릴게요.',
  call: '전화하기',
  sms: '사진 문자 보내기',
  image: { ready: true, src: '/images/midcta-photo.webp', alt: '싱크대 아래 고인 물을 휴대폰으로 찍는 손', file: 'midcta-photo.webp · 4:3', desc: '고인 물을 휴대폰으로 찍는 손' },
}

export const PROCESS = {
  title: '전화부터 마무리까지, 4단계예요.',
  steps: [
    { no: '01', title: '전화·사진 문자 접수', text: '07:00–22:00, 확인하는 대로 바로 연락드려요.', image: { ready: true, src: '/images/process-1.webp', alt: '휴대폰으로 받은 누수 사진', file: 'process-1.webp · 4:3', desc: '물 샌 사진이 뜬 휴대폰' } },
    { no: '02', title: '방문 점검, 작업 전 견적', text: '원인과 비용을 먼저 설명하고, 동의하시면 시작해요.', image: { ready: true, src: '/images/process-2.webp', alt: '분배기를 가리키며 설명하는 손', file: 'process-2.webp · 4:3', desc: '분배기를 가리키며 설명' } },
    { no: '03', title: '탐지·수리, 미장 마감', text: '새는 곳을 찾아 고치고, 바닥 마감까지 직접 해요.', image: { ready: true, src: '/images/process-3.webp', alt: '흙손으로 몰탈을 펴는 손', file: 'process-3.webp · 4:3', desc: '흙손으로 몰탈 미장' } },
    { no: '04', title: '물 틀어 확인하고 마무리', text: '다시 새지 않는지 함께 확인해요.', note: '[확인 필요: A/S 기간·보험 서류 안내]', image: { ready: true, src: '/images/process-4.webp', alt: '새 수전에서 흐르는 맑은 물', file: 'process-4.webp · 4:3', desc: '새 수전에서 흐르는 물' } },
  ],
}

export const FAQ = {
  title: '자주 묻는 질문',
  side: '여기 없는 건 전화로 편하게 물어보세요.',
  call: '전화로 물어보기',
  items: [
    { q: '누수 원인을 못 찾으면 비용이 나오나요?', a: '아니요. 누수 원인을 찾지 못하면 비용을 받지 않습니다.' },
    { q: '점검만 받고 공사를 안 하면 출장비가 있나요?', a: '[확인 필요: 답변]' },
    { q: '일배책 보험 서류, 카드·현금영수증도 되나요?', a: '[확인 필요: 답변]' },
    { q: '수리한 곳에서 다시 물이 새면 A/S 해주시나요?', a: '[확인 필요: 답변]' },
    { q: '당일 방문도 가능한가요?', a: '네, 일정이 비어 있으면 당일 방문이 가능합니다. 누수처럼 급한 경우에는 먼저 전화 주시면 최대한 빠르게 방문하겠습니다.' },
    { q: '부품(양변기, 수전 등)은 제가 직접 사야 하나요?', a: '저희가 제품을 준비해서 가져갈 수 있고, 직접 구매하신 제품으로 설치만 진행해 드릴 수도 있습니다. 원하시는 방식으로 말씀해 주세요.' },
    { q: '누수 위치를 모르는데 찾아주실 수 있나요?', a: '네, 누수탐지 장비로 누수 위치를 확인한 뒤 필요한 부분만 최소한으로 보수합니다. 아랫집에 물이 새는 경우에도 원인 확인이 가능합니다.' },
    { q: '작업 시간은 얼마나 걸리나요?', a: '수전·양변기 교체 같은 간단한 작업은 보통 1시간 안팎이며, 배관 교체나 누수 보수는 현장 상황에 따라 반나절 이상 걸릴 수 있습니다.' },
  ],
}

export const FINAL_CTA = {
  title: ['물 새는 걸 보셨다면,', '지금 전화 주세요.'],
  meta: '07:00–22:00 · 연중무휴 · 못 찾으면 0원',
  call: '전화하기',
  sms: '사진 문자 보내기',
  // 준비되면 ready true (images.md 24·25번)
  ready: true,
  image: '/images/cta-bg.webp',
  imageMobile: '/images/cta-bg-mobile.webp',
  tempStill: '/images/case-1.webp',
  placeholder: '배경 이미지 자리 · cta-bg.webp 2:1 / 모바일 9:16 · images.md 24·25번',
}

export const FOOTER = {
  areaTitle: '출장 지역',
  areaNote: '경기북부 4개 시로 직접 갑니다.',
  blog: '네이버 블로그',
  hoursLabel: '상담·출동',
  bizLabel: '사업자등록번호',
  copyright: '© 2026 오케이 누수·배관',
}
