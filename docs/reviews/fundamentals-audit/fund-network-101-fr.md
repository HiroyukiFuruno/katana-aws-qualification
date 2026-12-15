## fund-network-101
- locale: fr
- revision: 4
- correct: B
- asset SHA: e88e4154be4891d9dd7fa1f6f717fc6b262573bad7963ecb2d1c1e22c827293d
- question SHA: aa69742e877f0a0b21377590cb3f16e5015556d3c666912b12e833eee4365cfd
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "TCP établit une connexion avec l’homologue avant d’échanger la séquence d’octets.",
      "explanation": "La séquence d’octets est transférée entre les deux points de terminaison connectés."
    },
    {
      "id": "B",
      "text": "Si la transmission via TCP est confirmée, on peut conclure que la commande a été enregistrée.",
      "explanation": "La confirmation du transfert ne garantit pas que l’application a réussi à enregistrer la commande."
    },
    {
      "id": "C",
      "text": "TCP gère l’ordre et retransmet les données perdues.",
      "explanation": "Il transmet une séquence d’octets ordonnée à l’application réceptrice."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-network-101",
  "objectiveId": "transport",
  "prompt": "Le développeur d’un service de commandes utilise TCP afin que le serveur reçoive dans l’ordre la séquence d’octets envoyée par le client. Concernant ce que TCP garantit, sélectionnez une proposition incorrecte.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "transport",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "RFC 9293: Transmission Control Protocol (TCP)",
    "url": "https://www.rfc-editor.org/rfc/rfc9293.html"
  },
  "title": "Caractéristiques de TCP",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
