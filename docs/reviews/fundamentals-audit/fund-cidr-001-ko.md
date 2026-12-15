## fund-cidr-001
- locale: ko
- revision: 3
- correct: A
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: 7cbaf9f1e3a49501a178e64cc21954036089894bd5fa751f5fe6b64b0e4258c5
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
      "text": "/26은 /24보다 더 좁은 범위입니다.",
      "explanation": "정답입니다. /26은 호스트 비트가 6개이며 64개의 주소를 포함합니다."
    },
    {
      "id": "B",
      "text": "/26은 /24보다 더 넓은 범위입니다.",
      "explanation": "프리픽스 길이가 길수록 주소 범위는 좁아집니다."
    },
    {
      "id": "C",
      "text": "프리픽스는 포트 번호를 나타냅니다.",
      "explanation": "CIDR에서 슬래시 뒤의 숫자는 네트워크 부분의 비트 수입니다."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cidr-001",
  "objectiveId": "cidr",
  "prompt": "네트워크 관리자가 시작 주소가 같은 IPv4 CIDR 블록 10.0.0.0/24와 10.0.0.0/26을 비교하고 있습니다. 두 주소 범위의 관계에 대한 올바른 설명을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "cidr",
  "selectionPolarity": "correct",
  "source": {
    "label": "서브넷 CIDR 블록",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html"
  },
  "title": "프리픽스와 범위",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
