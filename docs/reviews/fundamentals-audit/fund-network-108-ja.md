## fund-network-108
- locale: ja
- revision: 2
- correct: B,D
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: f9575e4176f4332d3c70737abdbe7c20624f1735b6cf74ca9d273d26aa873935
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-creating-values.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- direct-source verification: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
- support: VPC公式本文でSGがprotocol・port range・source/destinationを制御すること、Route 53公式本文でTCP接続とHTTP/HTTPS要求を区別することを確認。TCP拒否をHTTP障害と断定しない推論を分離。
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
      "text": "宛先ポートの待受と、ポート許可を確認する",
      "explanation": "拒否はサービス待受または到達条件を確認する手掛かりです。"
    },
    {
      "id": "B",
      "text": "HTTPアプリを再デプロイすれば必ず解決すると決める",
      "explanation": "正解です。TCP段階の証拠だけではHTTPアプリが原因と決められません。"
    },
    {
      "id": "C",
      "text": "接続したIP、ポート、送信元を記録する",
      "explanation": "同じ条件で再観測するために必要です。"
    },
    {
      "id": "D",
      "text": "必要な範囲を確認せず全送信元に全ポートを公開する",
      "explanation": "正解です。最小許可を捨てても原因を特定できません。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-network-108",
  "objectiveId": "diagnosis",
  "prompt": "運用担当者が、注文APIの名前が想定どおりのIPに解決される一方、443番へのTCP接続が拒否されることを確認しました。HTTP応答はありません。次の調査方針として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "diagnosis",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "TCP拒否の調査",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
