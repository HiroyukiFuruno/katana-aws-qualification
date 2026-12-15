## fundamentals.networking-basics.checkpoint.diagnosis.v1
- locale: ja
- revision: 2
- correct: A
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: f254f2e5c79945b3c180959168c9b5aede727571848ca6410fd9e35b8eb939c3
- source URLs: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9110.html|https://www.rfc-editor.org/rfc/rfc9525.html
- AWS URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display URL: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html
- display sources: https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html=>https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html|https://www.rfc-editor.org/rfc/rfc9525.html=>https://www.rfc-editor.org/rfc/rfc9525.html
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
  "id": "fundamentals.networking-basics.checkpoint.diagnosis.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "変更ではなく証拠で次の段階を選ぶ",
  "prompt": "運用担当者がブラウザーで orders.example を開くと、サーバーが提示したTLS証明書の名前が接続先と一致しないと表示されました。HTTP応答は得られていません。どの情報を照合すべきですか。",
  "choices": [
    {
      "id": "A",
      "text": "ブラウザーが要求した orders.example と、提示された証明書のサブジェクト代替名（SAN）。",
      "explanation": "接続先のホスト名を、実際に提示された証明書がカバーしているか確かめます。"
    },
    {
      "id": "B",
      "text": "証明書の有効期限とブラウザーの時刻だけ。",
      "explanation": "有効期間の確認では、証明書に接続先の名前が含まれるかは分かりません。"
    },
    {
      "id": "C",
      "text": "HTTP 404の応答本文とウェブサーバーのページ一覧。",
      "explanation": "TLSで接続が止まっているため、HTTPの応答本文は届いていません。"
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
  "sectionId": "diagnosis",
  "objectiveId": "diagnosis",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
