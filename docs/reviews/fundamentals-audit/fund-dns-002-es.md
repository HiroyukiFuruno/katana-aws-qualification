## fund-dns-002
- locale: es
- revision: 3
- correct: A,C
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: 14e955a7e8da248310c2cc8708b6a8a8dfd9344c3a360439260c84684e39dfb9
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Permitir que la zona hospedada privada se resuelva desde toda Internet",
      "explanation": "Una zona hospedada privada se utiliza para la resolución de nombres dentro de las VPC asociadas a ella."
    },
    {
      "id": "B",
      "text": "Comprobar la asociación entre la VPC de origen de la consulta y la zona hospedada privada, así como el nombre del registro",
      "explanation": "Puede comprobar la zona y el nombre a los que puede acceder Resolver."
    },
    {
      "id": "C",
      "text": "Escribir direcciones IP en toda la configuración sin usar DNS",
      "explanation": "Esto dificulta los cambios operativos y la resolución de problemas."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-002",
  "objectiveId": "resolution",
  "prompt": "Un administrador de redes está evaluando una configuración que permita resolver, desde instancias EC2 dentro de una VPC, nombres registrados en una zona hospedada privada de Route 53. Seleccione dos configuraciones incorrectas de las siguientes.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "Resolución de nombres de VPC",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
