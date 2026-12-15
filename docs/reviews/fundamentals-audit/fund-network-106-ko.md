## fund-network-106
- locale: ko
- revision: 2
- correct: B
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: c5939ee514083c3f6e345bcab888f84461f3d47f27aabf228be91285dcd0953f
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
      "text": "애플리케이션 또는 리버스 프록시의 HTTP 라우팅을 확인한다",
      "explanation": "404는 HTTP 계층에서 리소스를 찾을 때 확인해야 하는 대상입니다."
    },
    {
      "id": "B",
      "text": "TLS를 비활성화하면 HTTP 리소스를 반드시 찾을 수 있다고 판단한다",
      "explanation": "정답입니다. TLS를 비활성화해도 HTTP 경로나 라우팅은 수정되지 않습니다."
    },
    {
      "id": "C",
      "text": "요청한 경로와 HTTP 메서드를 기록한다",
      "explanation": "HTTP 측의 재현 조건을 고정할 수 있습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-106",
  "objectiveId": "http-tls",
  "prompt": "운영 담당자가 주문 API를 조사하고 있습니다. TLS 핸드셰이크는 정상적으로 완료되었고 GET /orders는 HTTP 404를 반환합니다. 원인을 조사할 때 잘못된 판단을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Certificate Manager 사용 설명서",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "HTTP의 책임",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
