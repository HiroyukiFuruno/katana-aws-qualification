## fund-network-107
- locale: en
- revision: 2
- correct: A,B
- asset SHA: 7abd2b282eeba81956c17ea39bf7a36bddc03ee55744775679fdc4c89d9f1d66
- question SHA: cf609201015542e7dcc1ad779face427c77f2946602af1f662c1729b77e88980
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "The queried name and the IP returned by DNS",
      "explanation": "Correct. This fixes the destination for subsequent communication."
    },
    {
      "id": "B",
      "text": "How far the connection reached among the TCP connection, TLS verification, and HTTP response",
      "explanation": "Correct. This narrows down the first stage at which the failure occurred."
    },
    {
      "id": "C",
      "text": "The result of opening all ports because the cause was unknown",
      "explanation": "Opening all ports reduces security and makes the diagnostic evidence ambiguous."
    },
    {
      "id": "D",
      "text": "Record only whether it succeeded, without recording the name or port",
      "explanation": "Without reproduction conditions, you cannot compare the results after a change."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-107",
  "objectiveId": "diagnosis",
  "prompt": "A user cannot open the order site orders.example. The operations engineer does not yet know at which stage of communication the problem occurred. Select two pieces of information to use for the initial isolation.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "Step-by-Step Diagnosis",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
