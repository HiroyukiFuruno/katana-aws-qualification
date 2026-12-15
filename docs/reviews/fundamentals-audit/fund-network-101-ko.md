## fund-network-101
- locale: ko
- revision: 4
- correct: B
- asset SHA: e9c8bf389e7af7bc53d95b3c24c0e0194cc2c2370930b6151a29c7a25537135c
- question SHA: edd49e0ab5e3eb9007ae7699ad0659f33eb11f0759564738672a494ab30dbcd6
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "TCP는 상대방과 연결을 설정한 후 바이트 시퀀스를 주고받습니다.",
      "explanation": "연결된 두 엔드포인트 사이에서 바이트 시퀀스를 전송합니다."
    },
    {
      "id": "B",
      "text": "TCP를 통한 전송이 확인되면 주문 등록이 완료되었다고 판단할 수 있습니다.",
      "explanation": "전송 확인은 애플리케이션이 주문을 성공적으로 등록했음을 보장하지 않습니다."
    },
    {
      "id": "C",
      "text": "TCP는 순서를 관리하고 손실된 데이터를 재전송합니다.",
      "explanation": "수신 애플리케이션에 순서가 유지된 바이트 시퀀스를 전달합니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-101",
  "objectiveId": "transport",
  "prompt": "주문 서비스 개발자는 서버가 클라이언트가 보낸 바이트 시퀀스를 순서대로 수신하도록 TCP를 사용합니다. TCP가 보장하는 범위에 관해 잘못된 설명을 하나 고르세요.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "RFC 9293: Transmission Control Protocol (TCP)",
    "url": "https://www.rfc-editor.org/rfc/rfc9293.html"
  },
  "title": "TCP의 특성",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
