## fundamentals.networking-basics.checkpoint.transport.v1
- locale: zh-CN
- revision: 2
- correct: A
- asset SHA: fcf2786d51431fda09e5edc39470cf43daf87b2450c67c8d7be1136da950d056
- question SHA: 864c9d41be51cc3843fa9c9a7921be4b5a66423bcf710f367c3c6ba68039d63d
- source URLs: https://www.rfc-editor.org/rfc/rfc768|https://www.rfc-editor.org/info/rfc768/
- AWS URL: https://www.rfc-editor.org/rfc/rfc768
- display URL: https://www.rfc-editor.org/rfc/rfc768.html
- display sources: https://www.rfc-editor.org/rfc/rfc768=>https://www.rfc-editor.org/rfc/rfc768.html
- AWS reachability: original RFC source remains partial; canonical supplemental URL recorded
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.transport.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "根据由哪一层承担传输责任来选择 TCP 或 UDP",
  "prompt": "直播音频的开发者优先保证持续播放，而不是等待延迟到达的旧音频。数据包丢失时的播放方式可以由应用程序决定。请选择合适的通信方式。",
  "choices": [
    {
      "id": "A",
      "text": "将 UDP 作为候选，并由应用程序设计接收顺序调整和丢失时的播放方式。",
      "explanation": "UDP 不保证交付或顺序，因此由应用程序根据内容有效期决定丢失处理和重新排序。"
    },
    {
      "id": "B",
      "text": "选择 TCP，并预计延迟数据的重传不会影响播放时间。",
      "explanation": "TCP 可能需要等待丢失区段重传，因此必须与播放延迟要求进行对照。"
    },
    {
      "id": "C",
      "text": "选择 UDP，并预计按接收顺序播放即可保持发送顺序。",
      "explanation": "UDP 不保证数据报按发送顺序到达。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "RFC 768 — User Datagram Protocol",
    "url": "https://www.rfc-editor.org/rfc/rfc768"
  },
  "unitId": "fundamentals.networking-basics",
  "sectionId": "transport",
  "objectiveId": "transport",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
