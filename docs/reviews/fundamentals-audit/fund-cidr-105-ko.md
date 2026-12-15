## fund-cidr-105
- locale: ko
- revision: 2
- correct: B
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: abd71978bccb4131bc9280fac2b75d2b10479c3856fa2e02c614b653fa20ba05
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
      "text": "64개",
      "explanation": "5개의 주소가 예약됩니다."
    },
    {
      "id": "B",
      "text": "59개",
      "explanation": "정답입니다. 64개에서 예약된 5개를 뺍니다."
    },
    {
      "id": "C",
      "text": "60개",
      "explanation": "처음 4개 주소와 마지막 1개 주소가 예약되므로 올바르지 않습니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cidr-105",
  "objectiveId": "reserved",
  "prompt": "설계 담당자가 AWS에서 주소 범위를 할당한 일반 IPv4 /26 서브넷을 사용합니다. AWS가 예약하는 주소를 제외하면 리소스에 할당할 수 있는 IPv4 주소는 몇 개입니까? 올바른 수를 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "서브넷 CIDR 블록",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "예약된 IP",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
