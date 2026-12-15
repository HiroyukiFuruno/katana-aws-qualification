## fundamentals.cidr-subnets.checkpoint.cidr.v1
- locale: ko
- revision: 2
- correct: A
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: ccd224c16d7ae66ee3df5f411aa9752da4d785bcc46c5490e3e904e487b697d7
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。CIDR、subnet、route table、security groupの意味境界を保持。
- condition-change: 条件変更: CIDR/zone/routeを変えてもaddress range、subnet boundary、route target、stateful SGを分離して確認する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cidr-subnets.checkpoint.cidr.v1",
  "revision": 2,
  "category": "fundamentals.cidr-subnets",
  "version": "2026-11-learning",
  "title": "접두사 길이에 따라 주소 범위가 결정됩니다",
  "prompt": "10.0.0.0/24를 /26으로 나눕니다. 올바른 설명 하나를 선택하세요.",
  "choices": [
    {
      "id": "A",
      "text": "각 /26에는 64개의 주소가 있으며 서로 인접하게 배치할 수 있습니다",
      "explanation": "정답입니다."
    },
    {
      "id": "B",
      "text": "각 /26에는 256개의 주소가 있으며 서로 겹칩니다",
      "explanation": "/26에는 64개의 주소가 있습니다."
    },
    {
      "id": "C",
      "text": "접두사 길이를 변경해도 주소 범위는 변경되지 않습니다.",
      "explanation": "호스트 부분의 길이를 결정합니다."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "서브넷 CIDR 블록",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "unitId": "fundamentals.cidr-subnets",
  "sectionId": "cidr",
  "objectiveId": "cidr",
  "selectionPolarity": "correct",
  "requiredChoices": 1
}
```
