## fundamentals.domain-dns.checkpoint.ttl.v1
- locale: pt
- revision: 2
- correct: B
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: 2b6c480a29b1c7bd25404491702125305fb25022cebb8d5f334b44d792fc33c6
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.ttl.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "TTL é o tempo que um cache pode manter uma resposta",
  "prompt": "Depois que um administrador de DNS troca o destino, alguns usuários ainda se conectam ao endereço IP antigo. Escolha um motivo pelo qual reduzir o TTL nesse momento não faz a resposta antiga desaparecer imediatamente.",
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
      "text": "O Route 53 está rejeitando a alteração",
      "explanation": "Isso não significa necessariamente que a alteração foi rejeitada."
    },
    {
      "id": "B",
      "text": "O resolvedor está armazenando em cache a resposta existente de acordo com o TTL antigo",
      "explanation": "Os caches existentes permanecem até que o TTL antigo expire."
    },
    {
      "id": "C",
      "text": "Os registros A não podem ser alterados",
      "explanation": "Os registros A também podem ser alterados."
    },
    {
      "id": "D",
      "text": "O certificado TLS fixa o DNS",
      "explanation": "TLS e o armazenamento em cache do DNS são separados."
    }
  ],
  "source": {
    "label": "Configurações de DNS do Route 53 não estão em vigor",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "learning": {
    "reason": "Os caches existentes permanecem até que o TTL antigo expire.",
    "concept": "Impacto da alteração do TTL"
  }
}
```
