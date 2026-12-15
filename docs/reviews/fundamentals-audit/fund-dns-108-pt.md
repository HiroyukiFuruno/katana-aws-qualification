## fund-dns-108
- locale: pt
- revision: 2
- correct: B
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: 7764f5e9d8aa704c0c4a66059ec898ae542412a1c18ce314880faffa7f881922
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: hosted zoneを変えても authoritative dataとresolver cacheを混同しない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Verificar as configurações de origem do CloudFront para confirmar se o nome do host de destino, o protocolo e a porta estão corretos.",
      "explanation": "Como a solicitação chegou do visualizador ao CloudFront, investigar as condições da conexão do CloudFront à origem."
    },
    {
      "id": "B",
      "text": "Recriar o registro DNS usado pelos visualizadores e não investigar a comunicação do CloudFront com a origem.",
      "explanation": "O nome usado pelos visualizadores já foi resolvido com êxito. Para investigar a causa do 502, verificar as respostas do CloudFront e da origem."
    },
    {
      "id": "C",
      "text": "Registrar o horário da ocorrência e o identificador da solicitação e comparar a resposta do CloudFront com os registros do lado da origem.",
      "explanation": "Acompanhar o registro da solicitação relevante ajuda a determinar se ela chegou ao destino e qual lado retornou a resposta."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-108",
  "objectiveId": "boundary",
  "prompt": "Um profissional de operações web confirmou que o nome do host do site de pedidos é resolvido para o CloudFront conforme esperado. O navegador recebe HTTP 502 do CloudFront. Escolha uma abordagem de investigação incorreta nesta etapa.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "boundary",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Conceitos do Amazon Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/route-53-concepts.html"
  },
  "title": "DNS e HTTP",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
