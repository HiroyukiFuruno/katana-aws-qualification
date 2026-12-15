## fund-cidr-101
- locale: ko
- revision: 3
- correct: C
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: a245ee808ff11d0bbf74e5e6b6d41503f816e6f16e4513b728d81053eeaae378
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
      "text": "/24는 256개의 IPv4 주소를 나타냅니다.",
      "explanation": "2의 8제곱입니다."
    },
    {
      "id": "B",
      "text": "/26은 64개의 IPv4 주소를 나타냅니다.",
      "explanation": "2의 6제곱입니다."
    },
    {
      "id": "C",
      "text": "연속된 /26 두 개는 /24와 동일한 범위가 됩니다.",
      "explanation": "인접한 /26 두 개는 모두 128개의 주소를 포함합니다. 이 범위는 /25에 해당하며 256개의 주소로 이루어진 전체 /24가 되지 않습니다."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cidr-101",
  "objectiveId": "cidr",
  "prompt": "설계 담당자가 10.0.0.0/24 안에 10.0.0.0/26과 10.0.0.64/26을 할당했습니다. 나머지를 다른 서브넷에 사용할 수 있는지 판단할 때 IPv4 CIDR에 대해 잘못된 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "서브넷 CIDR 블록",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "범위 계산",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
