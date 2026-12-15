## fund-dns-104
- locale: pt
- revision: 3
- correct: B
- asset SHA: 569faf27c422232b07563a1099c5e98f3d51ae98d0344a75c7d787dbd8eab2d6
- question SHA: fc536b73ce7644ce7b87f4bd5ac148b2b36f9a727ceb97f94f70449c4c6fe4d8
- source URLs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display URL: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html
- display sources: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html=>https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html|https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html=>https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、Route 53 record/resolver/TTL/routing policy/DNS best practicesの直接記載と、設問シナリオへの適用推論を分離した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。Route 53 record/resolver/TTL/routingの直接事実と設問適用推論を区別。
- condition-change: 条件変更: endpointを変えてもDNS nameとIP直書きの運用差を確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、DNS責務・record・resolver・TTL・routingの意味反転なし。

### Current asset content read

```json
{
  "category": "ドメインとDNS",
  "choices": [
    {
      "id": "A",
      "text": "Definir o TTL como 0 e emitir o certificado",
      "explanation": "O TTL não corrige uma incompatibilidade no nome do certificado."
    },
    {
      "id": "B",
      "text": "Verificar o nome e a data de expiração do certificado no destino, além das configurações do lado do CloudFront",
      "explanation": "Isso permite investigar separadamente as responsabilidades de DNS e TLS."
    },
    {
      "id": "C",
      "text": "Alterar o registro A para um registro MX",
      "explanation": "Um registro de e-mail não resolve um problema de certificado."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-dns-104",
  "objectiveId": "boundary",
  "prompt": "Um administrador web confirmou que o nome do site é resolvido para a distribuição do CloudFront pretendida, mas o navegador exibe um erro de certificado HTTPS. Selecione uma configuração para verificar em seguida.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "boundary",
  "selectionPolarity": "correct",
  "source": {
    "label": "Tipos de registros DNS compatíveis com o Route 53",
    "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html"
  },
  "title": "Registros e TLS",
  "unitId": "fundamentals.domain-dns",
  "version": "2026-11-learning"
}
```
