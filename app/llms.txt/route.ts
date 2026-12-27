// AI 검색용 안내문. 빌드할 때 out/llms.txt 정적 파일로 만들어진다 (서버 기능 아님).
import { CASES, FAQ, SERVICES, SITE } from '@/lib/content'

export const dynamic = 'force-static'

export function GET() {
  const body = `# ${SITE.brand} (${SITE.legalName})

> ${SITE.summary}

- 웹사이트: ${SITE.url}/
- 전화 상담: ${SITE.phone} (${SITE.hours}, ${SITE.open})
- 출장 지역: ${SITE.region} (주력: ${SITE.areas.map((a) => `경기도 ${a}시`).join(', ')})
- 출장비: 무료
- 누수 원인을 찾지 못한 경우: 비용을 받지 않음
- 무상 A/S: 수리한 지점에 한해 2년
- 결제·증빙: 카드, 현금영수증, 세금계산서, 보험 청구 서류(요청 시)
- 상호: ${SITE.legalName} / 사업자등록번호: ${SITE.bizNumber}
- 네이버 블로그: ${SITE.blog}
- 마지막 수정일: ${SITE.updated}

## 주요 서비스

${SERVICES.leak.items.map((s) => `- ${s.title}: ${s.text}`).join('\n')}
${SERVICES.main.map((s) => `- ${s.title}: ${s.text} (${s.tags.join(', ')})`).join('\n')}
- 생활 수리: ${SERVICES.extras.map((e) => e.label).join(', ')}
- ${SERVICES.laundry.title}: ${SERVICES.laundry.text}

## 작업 순서

1. 전화 또는 사진 문자 접수 (${SITE.hours})
2. 방문 점검 후 원인과 비용을 먼저 설명하고, 동의하시면 시작
3. 탐지·수리 후 미장·타일·장판·도배 복구
4. 물을 틀어 함께 확인하고 마무리

## 실제 수리 사례

${CASES.items.map((c) => `### ${c.place}\n\n- 증상: ${c.symptom}\n- 원인: ${c.cause}\n- 해결: ${c.fix}`).join('\n\n')}

## 자주 묻는 질문

${FAQ.items.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}
`
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
