## fundamentals.networking-basics.checkpoint.transport.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: 24f47ced7d13f0efa9d040feefa070912bd0101bf85263e41dd5a8c6e9d3edc8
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.networking-basics.checkpoint.transport.v1",
  "revision": 2,
  "category": "fundamentals.networking-basics",
  "version": "2026-11-learning",
  "title": "Choisir TCP ou UDP selon le niveau qui assume la responsabilité de la livraison",
  "prompt": "Un développeur diffuse un flux audio en direct et privilégie la continuité de lecture à la réception tardive d’un ancien audio. L’application peut décider comment traiter les paquets manquants. Quel choix convient ?",
  "choices": [
    {
      "id": "A",
      "text": "Envisager UDP et concevoir dans l’application le réordonnancement à la réception ainsi que la lecture en cas de perte.",
      "explanation": "UDP ne garantit ni la livraison ni l’ordre. L’application définit donc la gestion des pertes et le réordonnancement selon la durée de validité."
    },
    {
      "id": "B",
      "text": "Choisir TCP en supposant que les retransmissions de données retardées n’affecteront pas le temps de lecture.",
      "explanation": "TCP peut attendre la retransmission d’une section perdue ; le choix doit donc être comparé aux exigences de latence de lecture."
    },
    {
      "id": "C",
      "text": "Choisir UDP en supposant que l’ordre d’envoi est conservé si la lecture suit l’ordre de réception.",
      "explanation": "UDP ne garantit pas l’arrivée des datagrammes dans l’ordre d’envoi."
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
