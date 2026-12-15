## fundamentals.networking-basics.checkpoint.transport.v1
- locale: zh-TW
- revision: 2
- correct: A
- asset SHA: 02502ef081bb933daa9480b811c72a4b931bca265cbccb31efff6deed4c292d5
- question SHA: 6c6eb6d5a34c403b40ac0b83d081d02facce5c1309b347c6ee89d430b1d3f6f6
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
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.transport.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "根據由哪一層承擔傳送責任來選擇 TCP 或 UDP",
  "prompt": "直播音訊的開發人員優先確保持續播放，而不是等待延遲到達的舊音訊。封包遺失時的播放方式可以由應用程式決定。請選出合適的通訊方式。",
  "choices": [
    {
      "id": "A",
      "text": "將 UDP 列為候選，並由應用程式設計接收順序調整和遺失時的播放方式。",
      "explanation": "UDP 不保證傳遞或順序，因此由應用程式根據內容有效期限決定遺失處理和重新排序。"
    },
    {
      "id": "B",
      "text": "選擇 TCP，並預期延遲資料的重傳不會影響播放時間。",
      "explanation": "TCP 可能需要等待遺失區段重傳，因此必須與播放延遲需求對照。"
    },
    {
      "id": "C",
      "text": "選擇 UDP，並預期依接收順序播放即可維持傳送順序。",
      "explanation": "UDP 不保證資料報依傳送順序到達。"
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
