## fund-cidr-106
- locale: ko
- revision: 2
- correct: A,C
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: 362a3743dc0f1baf7d4d8d14f7e2fc1bbc7e745713e2bab065683a4e1cbbe3ce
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
      "text": "필요한 수에 AWS 예약 IP를 더한 후 CIDR을 선택한다",
      "explanation": "정답입니다. 사용 가능한 주소 수를 기준으로 판단합니다."
    },
    {
      "id": "B",
      "text": "/27은 32개이므로 예약을 무시하면 50개에 사용할 수 있다",
      "explanation": "전체 개수로 계산해도 부족합니다."
    },
    {
      "id": "C",
      "text": "/26의 사용 가능한 59개 주소와 여유 공간을 확인한다",
      "explanation": "정답입니다."
    },
    {
      "id": "D",
      "text": "예약 IP는 통신할 때만 필요하므로 설계에서 제외한다",
      "explanation": "할당할 수 없으므로 계획에 포함해야 합니다."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-cidr-106",
  "objectiveId": "reserved",
  "prompt": "플랫폼 담당자는 한 서브넷에서 최대 50개의 IPv4 주소를 사용할 계획입니다. 향후 증가량은 확정되지 않았습니다. 새 서브넷의 크기를 결정하기 전에 취해야 할 조치 두 가지를 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "reserved",
  "selectionPolarity": "correct",
  "source": {
    "label": "서브넷 CIDR 블록",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "용량 추정",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
