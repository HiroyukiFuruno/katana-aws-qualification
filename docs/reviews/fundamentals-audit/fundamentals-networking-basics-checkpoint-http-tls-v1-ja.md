## fundamentals.networking-basics.checkpoint.http-tls.v1
- locale: ja
- revision: 2
- correct: A
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: 8c41f2b2cbd4daed4fa6fa92a07a6db21ad13f7393d118ccd0fdb90b70e347bb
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.http-tls.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "TLSは通信路、HTTPはアプリケーションの意味を扱う",
  "prompt": "利用者が商品サイトの /products/42 を開きました。TLSの接続は成立し、サイトのウェブサーバーからHTTP 404が返りました。運用担当者が最初に調べる箇所を1つ選んでください。",
  "choices": [
    {
      "id": "A",
      "text": "/products/42 に対応するルーティングと、対象の商品ページが存在するか。",
      "explanation": "HTTP 404はサーバーがHTTPリクエストに応答した結果です。要求パスの割り当てと対象の商品ページを確認します。"
    },
    {
      "id": "B",
      "text": "TLS証明書の有効期限と発行元。",
      "explanation": "TLSは成立しているので、今回のHTTP 404の原因として先に調べる項目ではありません。"
    },
    {
      "id": "C",
      "text": "ブラウザーがDNSの名前解決に失敗していないか。",
      "explanation": "今回はHTTP応答を返すサーバーに到達しています。名前解決の失敗を最初の仮説にはしません。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "http-tls",
  "objectiveId": "http-tls",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
