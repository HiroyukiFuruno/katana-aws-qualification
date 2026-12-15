## fund-dns-101
- locale: de
- revision: 2
- correct: A,B
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: 4386a89f7e53f98df80afbc11bf8ef9ce4ede0e2e6c0752e0e9b02fbeefbee4b
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: record typeを変えてもA/AAAA/CNAME等の値・用途を公式定義に沿って選ぶ。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Ein A-Datensatz für eine IPv4-Adresse",
      "explanation": "Ein A-Datensatz ordnet eine Adresse IPv4 zu."
    },
    {
      "id": "B",
      "text": "Ein AAAA-Datensatz für eine IPv6-Adresse",
      "explanation": "Ein AAAA-Datensatz ordnet eine Adresse IPv6 zu."
    },
    {
      "id": "C",
      "text": "Nur ein MX-Datensatz für das Ziel der Mailzustellung",
      "explanation": "MX bezeichnet ein Ziel für die Mailzustellung, nicht eine Webadresse."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-dns-101",
  "objectiveId": "records",
  "prompt": "Machen Sie web.example.com über IPv4 und IPv6 erreichbar. Wählen Sie zwei erforderliche Datensatzkombinationen aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "correct",
  "source": {
    "label": "Von Route 53 unterstützte DNS-Datensatztypen",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "A und AAAA",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
