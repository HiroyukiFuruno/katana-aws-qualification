## fund-dns-102
- locale: pt
- revision: 2
- correct: A
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: f67bc2effd2a2c9b7618e1a2712106511d70e355ac58d3315ba23c4ccf405f6a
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Criar um registro CNAME no ápice da zona hospedada que aponte para o nome de domínio do CloudFront.",
      "explanation": "Não é possível criar um registro CNAME comum no ápice da zona hospedada. Use um alias ao apontar para o CloudFront."
    },
    {
      "id": "B",
      "text": "Para IPv4, criar um registro A de alias que aponte para a distribuição do CloudFront.",
      "explanation": "Um registro A de alias do Route 53 pode apontar do ápice da zona hospedada para o CloudFront."
    },
    {
      "id": "C",
      "text": "Para IPv6, criar um registro AAAA de alias que aponte para a distribuição do CloudFront.",
      "explanation": "Quando IPv6 também é fornecido, configure um registro AAAA de alias separadamente do registro A."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-102",
  "objectiveId": "records",
  "prompt": "Um administrador de DNS direciona o ápice da zona hospedada, example.com, para uma distribuição do CloudFront habilitada para IPv6. O nome de domínio alternativo e o certificado já estão configurados na distribuição. Selecione uma configuração incorreta do Route 53.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "records",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Escolha de registros de alias e não alias",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html"
  },
  "title": "Aliases e CNAME",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
