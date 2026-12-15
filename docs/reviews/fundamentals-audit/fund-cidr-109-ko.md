## fund-cidr-109
- locale: ko
- revision: 2
- correct: B,D
- asset SHA: 983d5b009ef1790759f0516f091656150d1df5fe14f723337a8e8f52e78b8712
- question SHA: 66d1bd10e610b88500eae33d00ac99ced9cd2fe43787a77d883eb1e9c6e50623
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html|https://docs.aws.amazon.com/vpc/latest/userguide/working-with-igw.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html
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
      "text": "관련 라우팅 테이블의 IGW 경로를 확인한다",
      "explanation": "도달 가능성 조건을 확인합니다."
    },
    {
      "id": "B",
      "text": "서브넷 이름이 public이므로 라우팅 테이블을 확인하지 않는다",
      "explanation": "정답입니다. 이름은 근거가 되지 않습니다."
    },
    {
      "id": "C",
      "text": "443번 포트에 대한 허용과 서비스 리스너를 확인한다",
      "explanation": "라우팅 이외에 필요한 조건입니다."
    },
    {
      "id": "D",
      "text": "CIDR만 보고 포트와 리스너는 확인하지 않는다",
      "explanation": "정답입니다. CIDR만으로는 연결 조건을 충족할 수 없습니다."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cidr-109",
  "objectiveId": "public",
  "prompt": "운영 관리자는 퍼블릭 IPv4가 있는 EC2의 웹 애플리케이션에 인터넷에서 HTTPS로 연결할 수 없는 원인을 조사하고 있습니다. 잘못된 조사 방침을 두 가지 선택하세요.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "public",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon VPC 보안 그룹 규칙",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html"
  },
  "title": "공개 액세스 불가 문제 조사",
  "unitId": "fundamentals.cidr-subnets",
  "version": "2026-11-rebuild"
}
```
