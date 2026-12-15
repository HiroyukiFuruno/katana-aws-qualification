## fund-dns-110
- locale: de
- revision: 2
- correct: A,C
- asset SHA: b28afb8132b7bb139d29d75075c27313346b66768a7ddfa192b3eb8f12f2476b
- question SHA: 4793f84e51d21fbd1561144b18724c64bcf755e515725d370a0e5b2a402b2fc7
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: VPCを変えても Resolver rules/endpoint と public DNS delegationを別に評価する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Die private Zone im gesamten Internet veröffentlichen",
      "explanation": "Dies widerspricht dem Zweck einer privaten Zone."
    },
    {
      "id": "B",
      "text": "Eine öffentliche Zone für externe Benutzer beibehalten",
      "explanation": "Die Namensauflösung für externe Benutzer kann fortgesetzt werden."
    },
    {
      "id": "C",
      "text": "Jedem Client eine feste IP-Adresse zuweisen",
      "explanation": "Dadurch geht die Verwaltung über die Namensauflösung verloren."
    },
    {
      "id": "D",
      "text": "Die VPC-Zuordnung der privaten gehosteten Zone und die erwarteten Antworten innerhalb und außerhalb der VPC überprüfen",
      "explanation": "Dadurch kann der Abfragebereich im Entwurf getrennt werden."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-110",
  "objectiveId": "resolution",
  "prompt": "Es gibt eine öffentliche und eine private gehostete Zone mit demselben Namen, und nur innerhalb der VPC soll ein anderes Ziel zurückgegeben werden. Wählen Sie zwei falsche Entwürfe aus.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "Öffentliche Grenze",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
