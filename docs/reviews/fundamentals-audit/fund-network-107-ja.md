## fund-network-107
- locale: ja
- revision: 2
- correct: A,B
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: 97e1650cb5f2bbe6e3fa20b7916d7d9e16c1bea52f49b3cc8db469ec0b58d4c0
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "問い合わせた名前とDNSが返したIP",
      "explanation": "正解です。以降の通信先を固定できます。"
    },
    {
      "id": "B",
      "text": "TCP接続、TLS検証、HTTP応答のどこまで到達したか",
      "explanation": "正解です。最初の失敗段階を絞れます。"
    },
    {
      "id": "C",
      "text": "原因不明なので全ポートを開放した結果",
      "explanation": "全開放は安全性を下げ、診断の証拠を曖昧にします。"
    },
    {
      "id": "D",
      "text": "成功したかだけで、名前やポートを記録しない",
      "explanation": "再現条件がなければ変更後の比較ができません。"
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-network-107",
  "objectiveId": "diagnosis",
  "prompt": "利用者が注文サイト orders.example を開けません。運用担当者は、どの通信段階で問題が起きたかまだ把握していません。最初の切り分けに使う情報を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "段階的な診断",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
