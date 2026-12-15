## fund-network-106
- locale: ja
- revision: 2
- correct: B
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: 26e47ffa23c38d1612b34b6fc4c76533a27e279db95063e2322f0b3c21d1ec5d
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
      "text": "アプリまたはリバースプロキシのHTTPルーティングを確認する",
      "explanation": "404はHTTPのリソース探索で確認する対象です。"
    },
    {
      "id": "B",
      "text": "TLSを無効にすればHTTPリソースが必ず見つかると判断する",
      "explanation": "正解です。TLSを無効にしてもHTTPのパスやルーティングは修正されません。"
    },
    {
      "id": "C",
      "text": "要求したパスとHTTPメソッドを記録する",
      "explanation": "HTTP側の再現条件を固定できます。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-106",
  "objectiveId": "http-tls",
  "prompt": "運用担当者が注文APIを調査しています。TLSハンドシェイクは正常に終わり、GET /orders はHTTP 404を返します。原因を調べる際の判断として誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "http-tls",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Certificate Manager User Guide",
    "url": "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html"
  },
  "title": "HTTPの責任",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
