## fund-dns-106
- locale: es
- revision: 3
- correct: B,C
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: a30df1ef922daed32bc35bd1361430fabd28033053e0d68a7867bd2431390a94
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: resolver構成を変えてもDNS best practiceの冗長性・監視・権限分離を確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Reducir solo el TTL inmediatamente después del cambio.",
      "explanation": "Los cachés que usan el TTL anterior permanecerán."
    },
    {
      "id": "B",
      "text": "Mantener en funcionamiento el destino anterior después del cambio hasta que las respuestas DNS del destino anterior lleguen al final de su período de validez en caché.",
      "explanation": "Esto permite que los usuarios que usan las respuestas anteriores sigan conectados."
    },
    {
      "id": "C",
      "text": "Antes del cambio, comprobar el TTL actual, reducirlo y esperar a que caduquen los cachés almacenados con el TTL anteriormente más largo.",
      "explanation": "Aunque se reduzca el TTL de antemano, el tiempo de caducidad de los cachés almacenados con el TTL anterior no cambia de inmediato."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-106",
  "objectiveId": "ttl",
  "prompt": "El equipo de operaciones de un sitio de comercio electrónico cambiará los registros DNS de Route 53 al día siguiente para cambiar a un nuevo destino. También quiere mantener conectados a los usuarios cuyas respuestas DNS del destino anterior están almacenadas en caché. Seleccione dos acciones correctas para el plan de cambio.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Prácticas recomendadas de DNS de Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "TTL antes del cambio",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
