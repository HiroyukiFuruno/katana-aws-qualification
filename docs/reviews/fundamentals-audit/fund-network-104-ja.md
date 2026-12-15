## fund-network-104
- locale: ja
- revision: 3
- correct: A
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: 686c8ea191375702841438911653cd04464aaaef99a54ff8e9f169893b6458d0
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "TLS通信は成立しており、HTTP応答を返した側は要求されたリソースが見つからないと示した。",
      "explanation": "正解です。404はHTTP応答でありTLS失敗ではありません。"
    },
    {
      "id": "B",
      "text": "404があるためTLS証明書検証は失敗している",
      "explanation": "HTTP 404を受け取るには通常TLS段階を通過しています。"
    },
    {
      "id": "C",
      "text": "DNSだけを変更すれば404は必ず解消する",
      "explanation": "DNS成功後のHTTPルーティングやアプリ資源が原因になり得ます。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-network-104",
  "objectiveId": "http-tls",
  "prompt": "ブラウザで接続を確認している開発者が、TLSハンドシェイクの完了後にHTTP 404を受け取りました。その結果から判断できるものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "http-tls",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "TLSとHTTP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
