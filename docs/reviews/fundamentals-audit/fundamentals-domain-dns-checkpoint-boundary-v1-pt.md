## fundamentals.domain-dns.checkpoint.boundary.v1
- locale: pt
- revision: 2
- correct: D
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: 967592234ba4afedbf3fbe9a17979d51fef52215987e96db0e466098a03669a5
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.domain-dns",
  "id": "fundamentals.domain-dns.checkpoint.boundary.v1",
  "revision": 2,
  "category": "fundamentals.domain-dns",
  "version": "2026-11-learning",
  "title": "Distinguir falhas de resolução de nomes e falhas após a conexão",
  "prompt": "Um engenheiro de operações confirmou com dig que o site de pedidos é resolvido para o endereço IP esperado. O navegador exibe um erro de certificado na conexão HTTPS. Escolha uma próxima etapa de solução de problemas.",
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
      "text": "Excluir o registro DNS",
      "explanation": "Isso interrompe a resolução de nomes."
    },
    {
      "id": "B",
      "text": "Reduzir o TTL",
      "explanation": "Isso não corrige o erro de certificado existente."
    },
    {
      "id": "C",
      "text": "Parar o Route 53",
      "explanation": "Isso não isola um problema fora do DNS."
    },
    {
      "id": "D",
      "text": "Verificar o nome, o período de validade e as configurações de TLS do certificado apresentado pelo destino",
      "explanation": "Isso verifica a responsabilidade do TLS depois que o DNS é bem-sucedido."
    }
  ],
  "source": {
    "label": "Verificações de integridade e roteamento do Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html"
  },
  "learning": {
    "reason": "Isso verifica a responsabilidade do TLS depois que o DNS é bem-sucedido.",
    "concept": "DNS e TLS"
  }
}
```
