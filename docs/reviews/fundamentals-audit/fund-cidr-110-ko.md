## fund-cidr-110
- locale: ko
- revision: 2
- correct: B,C
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: 280aee2bbfdfb5154dbc8a436beb29d581fe9b7096bd6cc05b386aabf870165c
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html|https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html=>https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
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
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、CIDR計算・subnet設計・route・SGの意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.cidr-subnets",
  "choices": [
    {
      "id": "A",
      "text": "필요한 진입점만 공개 경로에 배치하고 다른 계층의 아웃바운드 요구 사항은 별도로 설계한다",
      "explanation": "공개 진입점을 제한하고 내부 계층의 아웃바운드 통신을 별도로 고려하는 것은 적절한 판단입니다."
    },
    {
      "id": "B",
      "text": "IGW 경로가 있으면 보안 그룹은 필요하지 않다",
      "explanation": "경로와 통신 권한은 별개의 조건입니다."
    },
    {
      "id": "C",
      "text": "private이라는 이름만으로 외부 도달을 차단할 수 있다",
      "explanation": "경로, 주소 및 권한을 확인해야 합니다."
    },
    {
      "id": "D",
      "text": "웹 계층에는 공개 경로를 제공하고 데이터베이스 계층에는 필요한 내부 통신만 허용한다.",
      "explanation": "사용자의 직접 연결을 웹 계층으로 제한하고 데이터베이스 계층의 공개를 방지할 수 있습니다."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cidr-110",
  "objectiveId": "public",
  "prompt": "아키텍트가 퍼블릭 웹 계층, 내부 애플리케이션 계층 및 데이터베이스 계층의 세 계층을 VPC에 배치합니다. 인터넷에서 직접 연결할 수 있어야 하는 계층은 웹 계층뿐입니다. 이 요구 사항에 대한 잘못된 판단을 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "서브넷 라우팅 테이블",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "계층별 공개 범위",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
