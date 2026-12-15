## fund-dns-107
- locale: es
- revision: 3
- correct: A
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: fbb9f5e7a4ad36a404c6c85b9d5676c4c1e4631c4f95c150ae486734a62ef1d5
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
- condition-change: 条件変更: domain/recordを変えても変更後の検証・rollback・cache影響を確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "El servidor DNS autoritativo está limitado a responder 300 consultas.",
      "explanation": "El TTL indica durante cuántos segundos se puede almacenar en caché la respuesta. No limita el número de consultas DNS."
    },
    {
      "id": "B",
      "text": "El resolver DNS recursivo normalmente puede almacenar en caché la respuesta durante un máximo de 300 segundos.",
      "explanation": "Cuando caduca la respuesta almacenada en caché, el resolver vuelve a obtener el registro cuando necesita responder a una nueva consulta."
    },
    {
      "id": "C",
      "text": "El TTL es independiente del tiempo de respuesta HTTP del servidor web.",
      "explanation": "El TTL especifica durante cuánto tiempo se puede almacenar en caché una respuesta DNS. No mide la rapidez con que un servidor web responde a solicitudes HTTP."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-107",
  "objectiveId": "ttl",
  "prompt": "El operador de un sitio establece en 300 el TTL del registro A del sitio. Un resolver DNS recursivo utilizado por los visitantes obtiene ese registro. ¿Qué afirmación sobre el TTL es incorrecta?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Prácticas recomendadas de DNS de Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "Significado del TTL",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
