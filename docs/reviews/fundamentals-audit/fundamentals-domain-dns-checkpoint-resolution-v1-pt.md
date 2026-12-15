## fundamentals.domain-dns.checkpoint.resolution.v1
- locale: pt
- revision: 2
- correct: A
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: 28b8da04c8276b327e34645dc99ccb9d76877bdc4ec47bc32745e9266529cf9d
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.resolution.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Até que o DNS retorne o registro correspondente ao nome de domínio",
  "prompt": "Um administrador de rede está investigando por que internal.example.com não pode ser resolvido por uma instância do EC2 na VPC. Selecione uma informação que deve ser verificada primeiro.",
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
      "text": "Verificar a associação entre a VPC de origem da consulta e a zona hospedada privada, além do nome do registro",
      "explanation": "Isso permite verificar o escopo de consulta do Resolver e o nome do destino."
    },
    {
      "id": "B",
      "text": "Reemitir o certificado",
      "explanation": "Isso não está diretamente relacionado ao problema anterior à resolução DNS."
    },
    {
      "id": "C",
      "text": "Definir o TTL como 0",
      "explanation": "Isso não corrige uma associação ou um registro ausente."
    },
    {
      "id": "D",
      "text": "Adicionar incondicionalmente o mesmo registro à zona pública",
      "explanation": "Isso altera o limite de design do nome privado."
    }
  ],
  "source": {
    "label": "Route 53 VPC Resolver",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html"
  },
  "learning": {
    "reason": "Isso permite verificar o escopo de consulta do Resolver e o nome do destino.",
    "concept": "Resolução de DNS privado"
  }
}
```
