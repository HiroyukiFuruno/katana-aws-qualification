## fund-network-101
- locale: ja
- revision: 4
- correct: B
- asset SHA: 3fa4ab2f1bd3f5e5f18d1db8159137fdcd45b79fcbb0b47f0d372ab9dfb9af8f
- question SHA: 57b33c472e9f056acab728d0d9ea47dd041107d7db7ab146a8e9b24b5508a644
- source URLs: https://www.rfc-editor.org/rfc/rfc9293.html
- AWS URL: https://www.rfc-editor.org/rfc/rfc9293.html
- display URL: https://www.rfc-editor.org/rfc/rfc9293.html
- display sources: https://www.rfc-editor.org/rfc/rfc9293.html=>https://www.rfc-editor.org/rfc/rfc9293.html
- AWS reachability: original RFC source remains partial; canonical supplemental URL recorded
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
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
      "text": "TCPは相手と接続を確立してから、バイト列をやり取りする。",
      "explanation": "接続した両端の間でバイト列を転送します。"
    },
    {
      "id": "B",
      "text": "TCPで送信が確認できれば、注文の登録が完了したと判断できる。",
      "explanation": "転送の確認は、アプリケーションによる注文登録の成功を保証しません。"
    },
    {
      "id": "C",
      "text": "TCPは順序の管理と、失われたデータの再送を行う。",
      "explanation": "受信側のアプリケーションに順序づけられたバイト列を渡します。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-101",
  "objectiveId": "transport",
  "prompt": "注文サービスの開発者は、クライアントが送ったバイト列をサーバーで順序どおりに受信するためにTCPを使います。TCPが保証する範囲について、誤っているものを1つ選んでください。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "RFC 9293: Transmission Control Protocol (TCP)",
    "url": "https://www.rfc-editor.org/rfc/rfc9293.html"
  },
  "title": "TCPの性質",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
