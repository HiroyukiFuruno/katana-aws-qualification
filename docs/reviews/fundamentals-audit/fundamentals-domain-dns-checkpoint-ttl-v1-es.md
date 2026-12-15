## fundamentals.domain-dns.checkpoint.ttl.v1
- locale: es
- revision: 2
- correct: B
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: 2384e46b74818aa7e07909a41afb6b9e3bcb30dd5d913086fd99d48e8364938e
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLを変えてもcache残存と変更反映遅延を考慮する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.ttl.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "TTL es el tiempo durante el que una caché puede conservar una respuesta",
  "prompt": "Después de que un administrador de DNS cambia el destino, algunos usuarios siguen conectándose a la dirección IP antigua. Elija un motivo por el que reducir el TTL en este momento no hace que la respuesta antigua desaparezca de inmediato.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "ttl",
  "sectionId": "ttl",
  "application": "apply",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Route 53 está rechazando el cambio",
      "explanation": "No significa necesariamente que se haya rechazado el cambio."
    },
    {
      "id": "B",
      "text": "El solucionador almacena en caché la respuesta existente según el TTL antiguo",
      "explanation": "Las cachés existentes permanecen hasta que caduca el TTL antiguo."
    },
    {
      "id": "C",
      "text": "Los registros A no se pueden cambiar",
      "explanation": "Los registros A también se pueden cambiar."
    },
    {
      "id": "D",
      "text": "El certificado TLS fija el DNS",
      "explanation": "TLS y el almacenamiento en caché de DNS son independientes."
    }
  ],
  "source": {
    "label": "La configuración de DNS de Route 53 no está en vigor",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "learning": {
    "reason": "Las cachés existentes permanecen hasta que caduca el TTL antiguo.",
    "concept": "Impacto del cambio del TTL"
  }
}
```
