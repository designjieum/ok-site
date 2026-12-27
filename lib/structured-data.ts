// 검색엔진·AI가 읽는 구조화 데이터. 화면에 보이는 문구(lib/content.ts)에서 그대로 만든다.
// 후기는 넣지 않는다: 자기 사이트에 올린 자기 업체 후기는 구글이 별점 표시 대상으로 인정하지 않는다.
import { CASES, FAQ, SERVICES, SITE } from '@/lib/content'

const url = `${SITE.url}/`
const id = (name: string) => ({ '@id': `${url}#${name}` })

const areaServed = [
  ...SITE.areas.map((a) => ({ '@type': 'City', name: `경기도 ${a}시` })),
  { '@type': 'City', name: '서울특별시' },
  { '@type': 'AdministrativeArea', name: '경기북부' },
]

const services = [
  ...SERVICES.leak.items.map((s) => ({ name: s.title, description: s.text })),
  ...SERVICES.main.map((s) => ({ name: s.title, description: s.text })),
  { name: '생활 수리', description: `${SERVICES.extras.map((e) => e.label).join('·')} 교체와 수리` },
  { name: SERVICES.laundry.title, description: SERVICES.laundry.text },
]

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      ...id('website'),
      url,
      name: SITE.brand,
      alternateName: SITE.legalName,
      inLanguage: 'ko-KR',
      publisher: id('business'),
    },
    {
      '@type': 'WebPage',
      ...id('webpage'),
      url,
      name: SITE.title,
      description: SITE.description,
      inLanguage: 'ko-KR',
      dateModified: SITE.updated,
      isPartOf: id('website'),
      about: id('business'),
      primaryImageOfPage: { '@type': 'ImageObject', url: SITE.url + SITE.ogImage, width: 1200, height: 630 },
    },
    {
      '@type': 'Plumber',
      ...id('business'),
      name: SITE.brand,
      alternateName: SITE.legalName,
      url,
      description: SITE.summary,
      telephone: `+82-${SITE.phone.replace(/^0/, '')}`,
      taxID: SITE.bizNumber,
      logo: `${SITE.url}/icon-512.png`,
      image: [SITE.url + SITE.ogImage, ...CASES.items.map((c) => SITE.url + c.after)],
      address: { '@type': 'PostalAddress', addressRegion: '경기도', addressCountry: 'KR' },
      areaServed,
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '07:00',
        closes: '22:00',
      },
      currenciesAccepted: 'KRW',
      paymentAccepted: '현금, 신용카드',
      knowsAbout: ['누수탐지', '배관공사', '난방배관', '방수·외벽 누수', '동파 수리', '온수기 설치'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${SITE.brand} 서비스`,
        itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', ...s, areaServed, provider: id('business') } })),
      },
      sameAs: [SITE.blog],
    },
    {
      '@type': 'FAQPage',
      ...id('faqpage'),
      inLanguage: 'ko-KR',
      isPartOf: id('webpage'),
      mainEntity: FAQ.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ],
}
