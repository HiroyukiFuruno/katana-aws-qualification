## fundamentals.domain-dns.checkpoint.boundary.v1
- locale: es
- revision: 2
- correct: D
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: fa406990aa438436f77596cb33f03fdf0a9c5d237c5a15877210606d8c70da56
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: DNS成功後のTLS/証明書条件を変えてもDNS層と証明書層を分離して診断する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.boundary.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Distinguir la resolución de nombres de los fallos posteriores a la conexión",
  "prompt": "Un ingeniero de operaciones confirmó con dig que el sitio de pedidos se resuelve en la dirección IP esperada. El navegador muestra un error de certificado en la conexión HTTPS. Elija el siguiente paso de solución de problemas.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "boundary",
  "sectionId": "boundary",
  "application": "integrate",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Eliminar el registro DNS",
      "explanation": "Esto interrumpe la resolución de nombres."
    },
    {
      "id": "B",
      "text": "Reducir el TTL",
      "explanation": "Esto no corrige el error de certificado existente."
    },
    {
      "id": "C",
      "text": "Detener Route 53",
      "explanation": "Esto no permite aislar un problema ajeno al DNS."
    },
    {
      "id": "D",
      "text": "Comprobar el nombre, el periodo de validez y la configuración de TLS del certificado que presenta el destino",
      "explanation": "Esto verifica la responsabilidad de TLS después de que el DNS se resuelva correctamente."
    }
  ],
  "source": {
    "label": "Comprobaciones de estado y enrutamiento de Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "learning": {
    "reason": "Esto verifica la responsabilidad de TLS después de que el DNS se resuelva correctamente.",
    "concept": "DNS y TLS"
  }
}
```
