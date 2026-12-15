## fund-dns-109
- locale: es
- revision: 2
- correct: B,C
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: 6703881606a40cda7bf4f1f73f0ede347b7aef406297a1642837b1155b38b413
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。 AWS CloudFront CNAME/HTTPS補助資料で証明書名・期限/HTTPS要件の直接事実を確認し、DNS/TLS診断の設問適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: routing policyを変えても weighted/latency/failoverの選択条件を分離する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Considerar que TLS es correcto porque DNS es correcto",
      "explanation": "Las respuestas DNS y la validación del certificado son independientes."
    },
    {
      "id": "B",
      "text": "Comprobar el contenido de la solicitud de la comprobación de estado y las condiciones de monitorización",
      "explanation": "Identificar qué comprueba la comprobación de estado."
    },
    {
      "id": "C",
      "text": "Comprobar por separado las condiciones de la comprobación de estado y el nombre, la caducidad y la configuración de TLS del certificado",
      "explanation": "Esto permite separar las responsabilidades de la monitorización y TLS."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-109",
  "objectiveId": "boundary",
  "prompt": "Aunque la comprobación de estado de Route 53 sea correcta, los usuarios reciben errores de TLS. Seleccione dos aspectos que deben comprobarse.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Comprobaciones de estado y enrutamiento de Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "title": "Alcance de la comprobación de estado",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
