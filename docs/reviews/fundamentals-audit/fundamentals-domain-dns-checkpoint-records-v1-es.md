## fundamentals.domain-dns.checkpoint.records.v1
- locale: es
- revision: 2
- correct: C
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: d4bfc23638002de40933a332cd43cf81eebe90b46460217dc7405f18d3718254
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: record typeを変えてもalias/non-aliasとzone apex制約を確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.records.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Elegir el registro DNS adecuado para el destino",
  "prompt": "Un administrador de DNS dirige example.com, el vértice de una zona alojada de Route 53, a una distribución de CloudFront. Elija una configuración de registro que utilizar.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "records",
  "sectionId": "records",
  "application": "apply",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "CNAME",
      "explanation": "No se puede crear un registro CNAME en el vértice de la zona."
    },
    {
      "id": "B",
      "text": "MX",
      "explanation": "Se utiliza para los destinos de entrega de correo."
    },
    {
      "id": "C",
      "text": "Registro A de alias o registro AAAA de alias",
      "explanation": "Permite dirigir el tráfico a un recurso de AWS compatible mediante un alias."
    },
    {
      "id": "D",
      "text": "TXT",
      "explanation": "No se utiliza para especificar un destino con texto arbitrario."
    }
  ],
  "source": {
    "label": "Elegir registros de alias y sin alias",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "learning": {
    "reason": "Permite dirigir el tráfico a un recurso de AWS compatible mediante un alias.",
    "concept": "Selección de registros"
  }
}
```
