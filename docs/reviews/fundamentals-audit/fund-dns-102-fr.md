## fund-dns-102
- locale: fr
- revision: 2
- correct: A
- asset SHA: 74071b5295c679da34da464c599a63a226a4cb059012815ec03e156a3c56a16b
- question SHA: 79520dab69449620d72734a785cd7dbdc2974cfe75f5873e24b8ae0f8fdeb235
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: AWS resourceを変えてもaliasと非aliasのtarget/zone apex制約を分ける。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Créer à l’apex de la zone hébergée un enregistrement CNAME pointant vers le nom de domaine CloudFront.",
      "explanation": "Un enregistrement CNAME standard ne peut pas être créé à l’apex de la zone hébergée. Utilisez un alias pour pointer vers CloudFront."
    },
    {
      "id": "B",
      "text": "Pour IPv4, créer un enregistrement A alias pointant vers la distribution CloudFront.",
      "explanation": "Un enregistrement A alias Route 53 peut pointer de l’apex de la zone hébergée vers CloudFront."
    },
    {
      "id": "C",
      "text": "Pour IPv6, créer un enregistrement AAAA alias pointant vers la distribution CloudFront.",
      "explanation": "Si IPv6 est également fourni, configurez un enregistrement AAAA alias séparément de l’enregistrement A."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-102",
  "objectiveId": "records",
  "prompt": "Un administrateur DNS dirige l’apex de la zone hébergée, example.com, vers une distribution CloudFront compatible IPv6. Le nom de domaine alternatif et le certificat sont déjà configurés sur la distribution. Sélectionnez une configuration Route 53 incorrecte.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Choix des enregistrements alias et non alias",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "title": "Alias et CNAME",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
