## fund-cidr-108
- locale: ko
- revision: 2
- correct: A,B
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: 4f8c857df783f9851c28c085bf80183546d146588a15459619e10b09c49241f9
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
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
      "text": "서브넷 라우팅 테이블에 IGW로 향하는 아웃바운드 경로가 있다",
      "explanation": "정답입니다. IGW는 경로 대상입니다."
    },
    {
      "id": "B",
      "text": "EC2에 퍼블릭 IPv4 주소 또는 Elastic IP가 있다",
      "explanation": "정답입니다. IGW를 통한 IPv4 도달 가능성에 필요합니다."
    },
    {
      "id": "C",
      "text": "서브넷 이름이 public이다",
      "explanation": "이름은 도달 가능성을 결정하지 않습니다."
    },
    {
      "id": "D",
      "text": "CIDR이 10.0.0.0/24이다",
      "explanation": "CIDR 숫자만으로는 공개 여부를 결정할 수 없습니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cidr-108",
  "objectiveId": "public",
  "prompt": "웹 관리자는 인터넷 사용자가 IPv4를 통해 인터넷에서 EC2로 직접 HTTPS 연결을 설정하도록 허용합니다. 애플리케이션의 리스닝과 통신 권한은 이미 구성되어 있습니다. 필요한 주소 및 라우팅 조건을 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "correct",
  "source": {
    "label": "서브넷 라우팅 테이블",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html"
  },
  "title": "공개 액세스 조건",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
