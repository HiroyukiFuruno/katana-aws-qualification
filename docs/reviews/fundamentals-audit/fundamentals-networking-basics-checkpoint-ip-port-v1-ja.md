## fundamentals.networking-basics.checkpoint.ip-port.v1
- locale: ja
- revision: 2
- correct: A
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: 0b42483e1656f909b9280af339a49c802930c9a30ae9ad8d409ee53c50066d92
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.ip-port.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "IPは宛先、ポートはサービス入口",
  "prompt": "運用担当者が同じ端末から1台のEC2インスタンスに接続しています。SSHは成功しますが、HTTPSはTCP 443番への接続時にタイムアウトし、TLSの処理には進みません。まず確認する項目の組み合わせを1つ選んでください。",
  "choices": [
    {
      "id": "A",
      "text": "TCP 443番の受信許可と、ウェブサーバーがそのポートで待ち受けているか。",
      "explanation": "SSHとHTTPSは異なるポートを使います。SSHの成功だけでは、TCP 443番の許可やウェブサーバーの待ち受けは確認できません。"
    },
    {
      "id": "B",
      "text": "HTTPSの証明書の有効期限と発行元。",
      "explanation": "TCP接続が成立しておらず、証明書が提示されるTLSの処理に進んでいません。"
    },
    {
      "id": "C",
      "text": "HTTPSの応答コードとリダイレクト先。",
      "explanation": "HTTPの応答が届く前にTCP接続で止まっています。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Amazon VPC security group rules",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "ip-port",
  "objectiveId": "ip-port",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
