## fundamentals.networking-basics.checkpoint.transport.v1
- locale: en
- revision: 2
- correct: A
- asset SHA: 7abd2b282eeba81956c17ea39bf7a36bddc03ee55744775679fdc4c89d9f1d66
- question SHA: e29522462350371806f987510a6f1b98f7d5ecf95d48034cc55f8f4bc5f92f0e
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
- locale reading judgement: en は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.transport.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Choose TCP or UDP Based on Where Delivery Responsibility Lies",
  "prompt": "A developer building a live audio stream prioritizes continuous playback over receiving audio that arrives too late. The application can decide what to play when a packet is missing. Which transport decision is appropriate?",
  "choices": [
    {
      "id": "A",
      "text": "Consider UDP and handle reordering and missing audio in the application.",
      "explanation": "UDP does not guarantee delivery or order. The application can decide how to handle gaps and reorder data within its playback deadline."
    },
    {
      "id": "B",
      "text": "Choose TCP and assume retransmissions will never affect playback timing.",
      "explanation": "TCP may wait for missing data to be retransmitted. Check what that delay means for playback."
    },
    {
      "id": "C",
      "text": "Choose UDP and assume playing packets in arrival order preserves the original order.",
      "explanation": "UDP does not guarantee that datagrams arrive in the order they were sent."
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
