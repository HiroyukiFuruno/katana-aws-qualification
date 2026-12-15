## fund-network-002
- locale: ja
- revision: 3
- correct: A
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: 444837b76e65f33d674b4693090b2609aace6fdc3329211ca6bcb472623ec91c
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "443番への許可と、そのポートでのサービス待受",
      "explanation": "正解です。IP到達と特定ポートの許可・待受は別に確認します。"
    },
    {
      "id": "B",
      "text": "S3バケット名だけ",
      "explanation": "バケット名は対象サービスのポート待受を示しません。"
    },
    {
      "id": "C",
      "text": "KMSキーのローテーションだけ",
      "explanation": "KMSキー管理はこのTCPサービス入口の確認ではありません。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-002",
  "objectiveId": "ip-port",
  "prompt": "運用担当者が、同じEC2で提供するSSHには接続できますが、443番ポートのHTTPSには接続できない原因を調べています。アドレスに到達していることを確認したあとで、次に調べる内容を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "サービス入口の確認",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
