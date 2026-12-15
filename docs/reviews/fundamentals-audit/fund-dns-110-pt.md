## fund-dns-110
- locale: pt
- revision: 2
- correct: A,C
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: 32486ddfe087323569a0fda54d58847070c4952c4770cd7ba435ba971c42e000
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Expor a zona privada a toda a Internet",
      "explanation": "Isso contradiz a finalidade de uma zona privada."
    },
    {
      "id": "B",
      "text": "Manter uma zona pública para usuários externos",
      "explanation": "A resolução de nomes para usuários externos pode continuar."
    },
    {
      "id": "C",
      "text": "Atribuir um IP fixo a cada cliente",
      "explanation": "Isso elimina o gerenciamento fornecido pela resolução de nomes."
    },
    {
      "id": "D",
      "text": "Verificar a associação da VPC à zona hospedada privada e as respostas esperadas dentro e fora da VPC",
      "explanation": "Isso permite separar o escopo das consultas no design."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-110",
  "objectiveId": "resolution",
  "prompt": "Há zonas hospedadas públicas e privadas com o mesmo nome, e você quer retornar um destino diferente somente dentro da VPC. Selecione dois designs incorretos.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "Limite público",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
