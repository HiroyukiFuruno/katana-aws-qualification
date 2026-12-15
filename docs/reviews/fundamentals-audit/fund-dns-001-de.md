## fund-dns-001
- locale: de
- revision: 3
- correct: B,C
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: f863bfe84e152ec759f0eb3b2e7b39f99ff2b635a247f1c13215f9a7f39b5078
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: public/private zoneやrecord typeを変えても authoritative DNS、resolver、health/routingの責務を分ける。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Die zu einem Namen gehörenden Informationen zum Verbindungsziel zurückgeben",
      "explanation": "DNS gibt anhand von Namen Antworten zu Datensätzen zurück."
    },
    {
      "id": "B",
      "text": "Die Gültigkeit von HTTPS-Zertifikaten gewährleisten",
      "explanation": "Die Überprüfung von TLS-Zertifikaten ist von DNS getrennt."
    },
    {
      "id": "C",
      "text": "Die Anwendungsauthentifizierung abschließen",
      "explanation": "Die Authentifizierung liegt in der Zuständigkeit der Anwendung."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-001",
  "objectiveId": "resolution",
  "prompt": "Wenn ein Benutzer eine Verbindung zu www.example.com herstellt, wählen Sie zwei falsche Aussagen über die Rolle von DNS aus.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon Route 53 concepts",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "Die Rolle der Namensauflösung",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
