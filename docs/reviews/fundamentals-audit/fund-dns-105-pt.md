## fund-dns-105
- locale: pt
- revision: 2
- correct: A
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: d938f2f2037d6c76dfc79d47928dba4eb4e26afc225965bf7303a58a76c5574d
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: TTLや変更対象を変えても propagation/cache と設定誤りを区別する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "O resolvedor pode estar armazenando em cache a resposta antiga de acordo com o TTL antigo",
      "explanation": "Os caches existentes permanecem até o TTL antigo expirar."
    },
    {
      "id": "B",
      "text": "Uma alteração de DNS sempre é refletida imediatamente para todos os usuários",
      "explanation": "Isso ignora o cache do resolvedor."
    },
    {
      "id": "C",
      "text": "Alterar o TTL exclui imediatamente os caches existentes",
      "explanation": "O TTL definido após a alteração não limpa os caches existentes."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-dns-105",
  "objectiveId": "ttl",
  "prompt": "Um administrador de DNS alterou o endereço IP de destino de api.example.com. O DNS autoritativo retorna o novo valor, mas alguns usuários ainda se conectam ao endereço IP antigo. Selecione um motivo possível.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configurações de DNS do Route 53 não aplicadas",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html"
  },
  "title": "TTL e propagação",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
