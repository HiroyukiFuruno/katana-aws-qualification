## fund-dns-105
- locale: de
- revision: 2
- correct: A
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: c70be9f787d5c8f5589e6f127cc310e7207bff745e1bb61e32d0f1c160762a3e
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLや変更対象を変えても propagation/cache と設定誤りを区別する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Der Resolver speichert möglicherweise die alte Antwort gemäß der alten TTL im Cache",
      "explanation": "Vorhandene Caches bleiben erhalten, bis die alte TTL abläuft."
    },
    {
      "id": "B",
      "text": "Eine DNS-Änderung wird immer sofort für alle Benutzer übernommen",
      "explanation": "Dabei wird der Cache des Resolvers ignoriert."
    },
    {
      "id": "C",
      "text": "Durch eine Änderung der TTL werden vorhandene Caches sofort gelöscht",
      "explanation": "Die TTL nach der Änderung löscht vorhandene Caches nicht."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-105",
  "objectiveId": "ttl",
  "prompt": "Ein DNS-Administrator hat die Ziel-IP-Adresse für api.example.com geändert. Der autoritative DNS-Server gibt den neuen Wert zurück, aber einige Benutzer verbinden sich weiterhin mit der alten IP-Adresse. Wählen Sie einen möglichen Grund aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "DNS-Einstellungen von Route 53 nicht wirksam",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "title": "TTL und Umschaltung",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
