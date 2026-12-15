## fund-network-101
- locale: zh-CN
- revision: 4
- correct: B
- asset SHA: fcf2786d51431fda09e5edc39470cf43daf87b2450c67c8d7be1136da950d056
- question SHA: e30e53eb2c83b0bbcc64ddd961618a6d328685b0d7f560ea72b6db7821d8e613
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
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "TCP 会先与对端建立连接，然后再交换字节序列。",
      "explanation": "字节序列会在已建立连接的两端之间传输。"
    },
    {
      "id": "B",
      "text": "如果确认 TCP 传输成功，就可以判断订单已完成注册。",
      "explanation": "传输确认并不能保证应用程序已成功注册订单。"
    },
    {
      "id": "C",
      "text": "TCP 会管理顺序，并重新传输丢失的数据。",
      "explanation": "它会将按顺序排列的字节序列传递给接收方应用程序。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-101",
  "objectiveId": "transport",
  "prompt": "订单服务的开发人员使用 TCP，以便服务器按顺序接收客户端发送的字节序列。关于 TCP 所保证的范围，请选择一项错误的说法。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "RFC 9293: Transmission Control Protocol (TCP)",
    "url": "https://www.rfc-editor.org/rfc/rfc9293.html"
  },
  "title": "TCP 的特性",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
