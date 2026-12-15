## fund-cidr-002
- locale: ko
- revision: 3
- correct: B
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: c2f295121d085794dad673becb435c7d8eaa1a6b461084a5cb2650bece8946f4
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "/25",
      "explanation": "/25는 2등분입니다."
    },
    {
      "id": "B",
      "text": "/26",
      "explanation": "정답입니다. 각각 64개의 주소를 갖는 4등분입니다."
    },
    {
      "id": "C",
      "text": "/24",
      "explanation": "분할하지 않습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-002",
  "objectiveId": "cidr",
  "prompt": "설계 담당자는 VPC에 할당된 10.0.0.0/24를 겹치지 않는 동일한 크기의 서브넷 4개로 모두 나누려고 합니다. 각 서브넷에 올바른 프리픽스 길이를 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "서브넷 CIDR 블록",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "4등분",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
