## fund-network-107
- locale: ko
- revision: 2
- correct: A,B
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: 7b5a7cea84ffffe403224651b1d1b269a620e879fa490bdc57a53fce393efda9
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html|https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
- support: Route 53公式本文でHTTP/HTTPSはTCP接続後に要求を送ること、HTTPSはTLSを要求することを確認。ACM公式本文で証明書識別・チェーンを確認し、最初の失敗段階の特定は推論として分離。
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
      "text": "조회한 이름과 DNS가 반환한 IP",
      "explanation": "정답입니다. 이후 통신의 대상을 고정할 수 있습니다."
    },
    {
      "id": "B",
      "text": "TCP 연결, TLS 검증, HTTP 응답 중 통신이 어디까지 도달했는지",
      "explanation": "정답입니다. 최초 실패 단계를 좁힐 수 있습니다."
    },
    {
      "id": "C",
      "text": "원인을 알 수 없어서 모든 포트를 개방한 결과",
      "explanation": "모든 포트를 개방하면 보안이 약화되고 진단 증거가 모호해집니다."
    },
    {
      "id": "D",
      "text": "성공했는지만 기록하고 이름이나 포트는 기록하지 않음",
      "explanation": "재현 조건이 없으면 변경 후 결과를 비교할 수 없습니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-107",
  "objectiveId": "diagnosis",
  "prompt": "사용자가 주문 사이트 orders.example을 열 수 없습니다. 운영 담당자는 아직 문제가 어느 통신 단계에서 발생했는지 파악하지 못했습니다. 초기 범위 좁히기에 사용할 정보 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC 보안 그룹 규칙",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "단계별 진단",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
