## fund-cidr-102
- locale: pt
- revision: 2
- correct: B
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 94ac2fe66c1daf553bf261a98b8db346275def1e6ae8f3bd970970a7a50ee623
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html|https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html=>https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。 AWS補助資料本文でsubnet sizing/IGW/security groupの直接事実を確認し、CIDR設計・route適用のシナリオ推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "Verificar se o CIDR candidato está dentro do CIDR da VPC",
      "explanation": "Uma sub-rede precisa estar contida na VPC."
    },
    {
      "id": "B",
      "text": "É possível usar o mesmo CIDR se as AZs forem diferentes",
      "explanation": "Correto. Os CIDRs das sub-redes na mesma VPC não podem se sobrepor, independentemente da AZ."
    },
    {
      "id": "C",
      "text": "Comparar os endereços inicial e final para verificar a sobreposição",
      "explanation": "Verifique os intervalos numéricos."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-102",
  "objectiveId": "planning",
  "prompt": "Um administrador de rede está criando sub-redes em duas zonas de disponibilidade da mesma VPC. Ao atribuir um CIDR IPv4 a cada sub-rede, selecione uma afirmação incorreta.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "planning",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Fundamentos de sub-redes da VPC",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-subnet-basics.html"
  },
  "title": "Sem sobreposição",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
