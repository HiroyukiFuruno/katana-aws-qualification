## fundamentals.cidr-subnets.checkpoint.public.v1
- locale: pt
- revision: 2
- correct: A
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: f20604b59471f177cfd1d9bcc84b41be79e8da38ca4c7da3b1b25153e837f1ab
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.public.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "Verificar as condições para conectividade externa",
  "prompt": "A instância do EC2 tem um endereço IPv4 público, mas não há uma rota para um IGW na tabela de rotas da sub-rede. Escolha uma conclusão correta.",
  "choices": [
    {
      "id": "A",
      "text": "Um endereço IPv4 público, por si só, não atende às condições de alcance da Internet.",
      "explanation": "Correto. Também é necessária uma rota para um IGW."
    },
    {
      "id": "B",
      "text": "É possível criar uma rota usando apenas uma NACL.",
      "explanation": "Uma NACL avalia as permissões; ela não cria rotas."
    },
    {
      "id": "C",
      "text": "Alterar o CIDR elimina a necessidade de um IGW.",
      "explanation": "O alcance externo exige uma rota de gateway apropriada."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Tabelas de rotas de sub-redes",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "public",
  "objectiveId": "public",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
