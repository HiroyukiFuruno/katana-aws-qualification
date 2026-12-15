## fundamentals.networking-basics.checkpoint.http-tls.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: e87891d970b6d7c333a872ca499db7130bc7485cf4835a968dbd444ed0baf9d3
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html|https://www.rfc-editor.org/rfc/rfc9846.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html=>https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9846.html=>https://www.rfc-editor.org/rfc/rfc9846.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.http-tls.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "TLS는 통신 채널을 처리하고 HTTP는 애플리케이션 의미를 처리한다",
  "prompt": "사용자가 상품 사이트의 /products/42를 열었습니다. TLS 연결은 성립했고 사이트의 웹 서버가 HTTP 404를 반환했습니다. 운영 담당자가 먼저 조사할 곳을 하나 선택하세요.",
  "choices": [
    {
      "id": "A",
      "text": "/products/42에 해당하는 라우팅과 대상 상품 페이지가 존재하는지 여부",
      "explanation": "HTTP 404는 서버가 HTTP 요청에 응답한 결과입니다. 요청 경로의 매핑과 대상 상품 페이지를 확인합니다."
    },
    {
      "id": "B",
      "text": "TLS 인증서의 유효 기간과 발급 기관",
      "explanation": "TLS가 성립했으므로 이번 HTTP 404의 원인으로 먼저 조사할 항목이 아닙니다."
    },
    {
      "id": "C",
      "text": "브라우저가 DNS 이름 확인에 실패하지 않았는지 여부",
      "explanation": "이번에는 HTTP 응답을 반환하는 서버에 도달했습니다. 이름 확인 실패를 최초 가설로 삼지 않습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager 사용 설명서",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "http-tls",
  "objectiveId": "http-tls",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
