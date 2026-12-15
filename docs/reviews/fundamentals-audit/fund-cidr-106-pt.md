## fund-cidr-106
- locale: pt
- revision: 2
- correct: A,C
- asset SHA: 054cff198a13bcc6d41fdc17f2741ea4be99907c488e5def80417c887880f195
- question SHA: 07fcd957c31c18692d9be43b4b883f26984d227b06c6bf5efba8d4d3d934b361
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CIDR/subnet sizing、VPC subnet basics、route table、security groupの直接事実と設問適用推論を区別した。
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
      "text": "Adicionar os IPs reservados pela AWS à quantidade necessária e escolher o CIDR",
      "explanation": "Correto. A decisão deve ser baseada no número de endereços disponíveis."
    },
    {
      "id": "B",
      "text": "Como /27 tem 32 endereços, é possível usar 50 se os endereços reservados forem ignorados",
      "explanation": "Mesmo considerando o total, não há endereços suficientes."
    },
    {
      "id": "C",
      "text": "Verificar os 59 endereços disponíveis em /26 e a margem restante",
      "explanation": "Correto."
    },
    {
      "id": "D",
      "text": "Excluir os IPs reservados do projeto porque eles são necessários apenas durante a comunicação",
      "explanation": "Eles não podem ser atribuídos, portanto precisam ser incluídos no planejamento."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-cidr-106",
  "objectiveId": "reserved",
  "prompt": "Um engenheiro de plataforma planeja usar até 50 endereços IPv4 em uma sub-rede. A quantidade de crescimento futuro não foi determinada. Selecione duas ações a serem tomadas antes de decidir o tamanho da nova sub-rede.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "Blocos CIDR de sub-rede",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "Estimativa de capacidade",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
