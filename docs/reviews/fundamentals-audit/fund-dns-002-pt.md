## fund-dns-002
- locale: pt
- revision: 3
- correct: A,C
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: a6878529a82c3fad975678aabe1235af90525d9cb15c327c96b6abfb39c29588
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
- condition-change: 条件変更: VPCやendpointを変えてもResolver inbound/outboundの経路と名前解決方向を確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Permitir que a zona hospedada privada seja resolvida por toda a Internet",
      "explanation": "Uma zona hospedada privada é usada para resolução de nomes nas VPCs associadas a ela."
    },
    {
      "id": "B",
      "text": "Verificar a associação entre a VPC de origem da consulta e a zona hospedada privada, além do nome do registro",
      "explanation": "É possível verificar a zona e o nome que o Resolver pode referenciar."
    },
    {
      "id": "C",
      "text": "Escrever endereços IP em todas as configurações sem usar DNS",
      "explanation": "Isso dificulta as alterações operacionais e a solução de problemas."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-002",
  "objectiveId": "resolution",
  "prompt": "Um administrador de rede está avaliando uma configuração que permita resolver, a partir de instâncias EC2 em uma VPC, nomes registrados em uma zona hospedada privada do Route 53. Selecione duas configurações incorretas entre as opções a seguir.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "Resolução de nomes da VPC",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
