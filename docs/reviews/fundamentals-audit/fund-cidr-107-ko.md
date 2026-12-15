## fund-cidr-107
- locale: ko
- revision: 2
- correct: A
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: cb8fb72e6b73be2f1073c14cce6493e9ab97723884106f5448ef1cabbfc54158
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
      "text": "주소가 부족할 때 예약 IP를 EC2 주소로 할당한다",
      "explanation": "정답입니다. 예약 IP는 일반적으로 리소스에 할당할 수 없습니다."
    },
    {
      "id": "B",
      "text": "필요한 CIDR을 추정할 때 예약 IP 수를 포함한다",
      "explanation": "이렇게 하면 사용 가능한 주소 수를 올바르게 판단할 수 있습니다."
    },
    {
      "id": "C",
      "text": "예약 주소 수는 CIDR 용량 계획에 영향을 준다",
      "explanation": "사용 가능한 주소 수를 줄입니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-107",
  "objectiveId": "reserved",
  "prompt": "실행 중인 VPC에서 운영 담당자가 IPv4 주소 부족 문제를 조사하고 있습니다. 서브넷에서 AWS가 예약하는 주소와 관련하여 잘못된 조치 하나를 선택하세요.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "서브넷 CIDR 블록",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "예약 주소 처리",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
