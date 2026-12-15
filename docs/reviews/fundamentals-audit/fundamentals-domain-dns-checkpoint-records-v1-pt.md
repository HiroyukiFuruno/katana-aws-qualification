## fundamentals.domain-dns.checkpoint.records.v1
- locale: pt
- revision: 2
- correct: C
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: 4a466efc4b484316b2df4344423159af94a52cc98e6866dbc36583935dc7ea86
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.records.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Escolher o registro DNS adequado ao destino",
  "prompt": "Um administrador de DNS direciona example.com, o vértice de uma zona hospedada do Route 53, para uma distribuição do CloudFront. Escolha uma configuração de registro a ser usada.",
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
      "explanation": "Não é possível criar um registro CNAME no vértice da zona."
    },
    {
      "id": "B",
      "text": "MX",
      "explanation": "Usado para destinos de entrega de e-mail."
    },
    {
      "id": "C",
      "text": "Registro A de alias ou registro AAAA de alias",
      "explanation": "Ele pode direcionar o tráfego para um recurso da AWS compatível usando um alias."
    },
    {
      "id": "D",
      "text": "TXT",
      "explanation": "Não é usado para especificar um destino com texto arbitrário."
    }
  ],
  "source": {
    "label": "Escolha de registros de alias e não alias",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "learning": {
    "reason": "Ele pode direcionar o tráfego para um recurso da AWS compatível usando um alias.",
    "concept": "Seleção de registro"
  }
}
```
