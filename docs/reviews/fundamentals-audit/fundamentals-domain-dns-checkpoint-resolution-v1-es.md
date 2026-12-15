## fundamentals.domain-dns.checkpoint.resolution.v1
- locale: es
- revision: 2
- correct: A
- asset SHA: b8dbfca3c3352599dc2323fbdab2ff7da719ec51c5ef30ad7313ec494d028419
- question SHA: 576a1d7cdd796f58b297d39b202bf75e57dbb9ab6c9d1e69cffbe297cd3a55c5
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: query sourceを変えてもResolverの名前解決経路とauthoritative zoneを分ける。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.resolution.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Hasta que DNS devuelva el registro correspondiente al nombre de dominio",
  "prompt": "Un administrador de red está investigando por qué internal.example.com no se puede resolver desde una instancia de EC2 en la VPC. Seleccione un dato que se deba comprobar primero.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "resolution",
  "sectionId": "resolution",
  "application": "apply",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Comprobar la asociación entre la VPC que realiza la consulta y la zona alojada privada, así como el nombre del registro",
      "explanation": "Esto permite comprobar el alcance de búsqueda de Resolver y el nombre de destino."
    },
    {
      "id": "B",
      "text": "Volver a emitir el certificado",
      "explanation": "Esto no está directamente relacionado con el problema anterior a la resolución DNS."
    },
    {
      "id": "C",
      "text": "Establecer el TTL en 0",
      "explanation": "Esto no corrige una asociación ni un registro que falten."
    },
    {
      "id": "D",
      "text": "Añadir incondicionalmente el mismo registro a la zona pública",
      "explanation": "Esto cambia el límite de diseño del nombre privado."
    }
  ],
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "learning": {
    "reason": "Esto permite comprobar el alcance de búsqueda de Resolver y el nombre de destino.",
    "concept": "Resolución de DNS privado"
  }
}
```
