## fund-dns-110
- locale: es
- revision: 2
- correct: A,C
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: 91522d20613466e1c30f4cad047df90ec02831cd27bf819a630cf139a684c49b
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Exponer la zona privada a todo Internet",
      "explanation": "Esto contradice el propósito de una zona privada."
    },
    {
      "id": "B",
      "text": "Mantener una zona pública para los usuarios externos",
      "explanation": "La resolución de nombres para los usuarios externos puede continuar."
    },
    {
      "id": "C",
      "text": "Asignar una IP fija a todos los clientes",
      "explanation": "Esto elimina la gestión proporcionada por la resolución de nombres."
    },
    {
      "id": "D",
      "text": "Comprobar la asociación de la VPC con la zona alojada privada y las respuestas esperadas dentro y fuera de la VPC",
      "explanation": "Esto permite separar el alcance de las consultas en el diseño."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-dns-110",
  "objectiveId": "resolution",
  "prompt": "Hay una zona alojada pública y una privada con el mismo nombre, y se quiere devolver un destino diferente solo dentro de la VPC. Seleccione dos diseños incorrectos.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "resolution",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "title": "Límite público",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
