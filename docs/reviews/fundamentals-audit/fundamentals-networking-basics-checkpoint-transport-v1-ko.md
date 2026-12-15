## fundamentals.networking-basics.checkpoint.transport.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: db430f145a3181da62c3e106ad80f9e4b8f332b04b3412db703e63dd8a862d48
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.transport.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "전송 책임을 어디에 둘지에 따라 TCP와 UDP 선택하기",
  "prompt": "라이브 음성을 스트리밍하는 개발자는 늦게 도착한 오래된 음성보다 재생 지속을 우선합니다. 패킷이 누락되었을 때 재생 방법은 애플리케이션에서 결정할 수 있습니다. 통신 방식의 선택으로 적절한 것을 하나 고르세요.",
  "choices": [
    {
      "id": "A",
      "text": "UDP를 후보로 삼고 수신 순서 조정과 누락 시 재생을 애플리케이션에서 설계합니다.",
      "explanation": "UDP는 전달이나 순서를 보장하지 않으므로, 사용 기한에 맞춘 누락 처리와 재정렬을 애플리케이션에서 결정합니다."
    },
    {
      "id": "B",
      "text": "TCP를 선택하고 지연된 데이터의 재전송이 재생 시간에 영향을 주지 않을 것으로 예상합니다.",
      "explanation": "TCP에서는 누락된 구간의 재전송을 기다릴 수 있으므로 재생 지연 요구 사항과 대조해야 합니다."
    },
    {
      "id": "C",
      "text": "UDP를 선택하고 수신 순서대로 재생하면 전송 순서가 유지된다고 예상합니다.",
      "explanation": "UDP에서는 데이터그램이 전송 순서대로 도착한다고 보장하지 않습니다."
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
