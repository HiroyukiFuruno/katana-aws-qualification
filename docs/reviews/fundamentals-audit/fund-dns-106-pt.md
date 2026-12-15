## fund-dns-106
- locale: pt
- revision: 3
- correct: B,C
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: bb08b6c162e32de29fb5775543a3aa9dac334319eedba5e4104bb7e4ffc04f00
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Diminuir apenas o TTL imediatamente após a mudança.",
      "explanation": "Os caches que usam o TTL antigo permanecerão."
    },
    {
      "id": "B",
      "text": "Continuar mantendo o destino antigo em execução após a mudança até que as respostas DNS do destino antigo atinjam o fim do período de validade do cache.",
      "explanation": "Isso permite que os usuários que usam as respostas antigas continuem conectados."
    },
    {
      "id": "C",
      "text": "Antes da mudança, verificar o TTL atual, reduzi-lo e aguardar a expiração dos caches armazenados com o TTL anteriormente mais longo.",
      "explanation": "Mesmo reduzindo o TTL antecipadamente, o tempo de expiração dos caches armazenados com o TTL antigo não muda imediatamente."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-dns-106",
  "objectiveId": "ttl",
  "prompt": "A equipe de operações de um site de comércio eletrônico alterará os registros DNS do Route 53 no dia seguinte para mudar para um novo destino. A equipe também quer manter conectados os usuários que têm respostas DNS do destino antigo em cache. Selecione duas ações corretas para o plano de mudança.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "ttl",
  "selectionPolarity": "correct",
  "source": {
    "label": "Práticas recomendadas de DNS do Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html"
  },
  "title": "TTL antes da mudança",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
