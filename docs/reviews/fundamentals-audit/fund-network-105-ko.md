## fund-network-105
- locale: ko
- revision: 2
- correct: A,B
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: 1111751b08642a203689c53869d66252834286a2f58b6d37cae85396702a9f26
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate-characteristics.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
- support: RFC 9525本文でTLSサービス識別とsubjectAltNameによるDNS名照合を確認。ACM公式本文で信頼階層、証明書の有効性、X.509チェーンを確認。HTTP応答なしの適用推論を分離。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "인증서의 SAN(주체 대체 이름)에 orders.example이 포함되어 있는지 여부",
      "explanation": "정답입니다. 연결 이름과 인증서 이름이 일치하는지 확인합니다."
    },
    {
      "id": "B",
      "text": "인증서의 유효 기간 및 신뢰 체인",
      "explanation": "정답입니다. 이는 TLS 검증의 조건입니다."
    },
    {
      "id": "C",
      "text": "HTTP 404 본문만",
      "explanation": "TLS가 완료되지 않았으므로 HTTP 본문은 진단 자료가 아닙니다."
    },
    {
      "id": "D",
      "text": "애플리케이션의 JSON 응답 형식만",
      "explanation": "이는 TLS 인증서 검증의 사전 단계가 아닙니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-105",
  "objectiveId": "http-tls",
  "prompt": "운영 담당자가 주문 페이지의 orders.example에 연결하면 브라우저에 인증서 이름이 일치하지 않는다는 오류가 표시된다고 보고했습니다. HTTP 응답은 받지 못했습니다. TLS 인증서를 검증할 때 확인할 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Certificate Manager 사용 설명서",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "인증서 검증",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
