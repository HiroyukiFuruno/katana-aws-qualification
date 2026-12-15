## fund-dns-102
- locale: es
- revision: 2
- correct: A
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: a1b6ce0952641d989d3108d573de253630045c62632f02cfa40901ee8f2fda4b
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Crear en el vértice de la zona hospedada un registro CNAME que apunte al nombre de dominio de CloudFront.",
      "explanation": "No se puede crear un registro CNAME estándar en el vértice de la zona hospedada. Use un alias al apuntar a CloudFront."
    },
    {
      "id": "B",
      "text": "Para IPv4, crear un registro A de alias que apunte a la distribución de CloudFront.",
      "explanation": "Un registro A de alias de Route 53 puede apuntar desde el vértice de la zona hospedada a CloudFront."
    },
    {
      "id": "C",
      "text": "Para IPv6, crear un registro AAAA de alias que apunte a la distribución de CloudFront.",
      "explanation": "Cuando también se proporciona IPv6, configure un registro AAAA de alias por separado del registro A."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-102",
  "objectiveId": "records",
  "prompt": "Un administrador de DNS dirige el vértice de la zona hospedada, example.com, a una distribución de CloudFront habilitada para IPv6. El nombre de dominio alternativo y el certificado ya están configurados en la distribución. Seleccione una configuración incorrecta de Route 53.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Selección de registros de alias y sin alias",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "title": "Alias y CNAME",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
