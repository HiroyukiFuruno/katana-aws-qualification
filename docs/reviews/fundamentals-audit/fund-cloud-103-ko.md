## fund-cloud-103
- locale: ko
- revision: 3
- correct: A,B
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: a1186da670ca02c2ceeba5c1a8d42b1128162164e47f9076dc80b1757ec78d7a
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを別サービスへ変えても、初期費用/運用費用と需要変動の比較を分離する。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "평소 사용량을 측정하고 월말 전에 필요한 용량까지 늘릴 수 있는 구성으로 시작한다.",
      "explanation": "평소 필요한 용량을 실제 측정으로 정하고 월말에 대비해 대수를 늘릴 수 있도록 합니다."
    },
    {
      "id": "B",
      "text": "집계가 끝난 후 늘린 컴퓨팅 리소스를 줄인다.",
      "explanation": "부하가 낮을 때 불필요한 실행을 줄일 수 있습니다."
    },
    {
      "id": "C",
      "text": "모든 리소스를 항상 최대량으로 실행한다.",
      "explanation": "항상 최대량으로 실행하면 부하 변동이 비용에 반영되지 않습니다."
    },
    {
      "id": "D",
      "text": "자동 조정의 조건과 상한을 확인하지 않는다.",
      "explanation": "자동화에도 조건과 상한을 확인해야 합니다."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-103",
  "objectiveId": "cloud-1",
  "prompt": "주문 시스템 운영 팀은 월말에만 주문 집계 처리량이 증가하므로 집계용 컴퓨팅 리소스를 재검토하고 있습니다. 월말 처리 능력을 확보하면서 평소에 불필요한 컴퓨팅 리소스를 실행하지 않는 방법을 두 개 선택하세요.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: 클라우드 컴퓨팅의 6가지 이점",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "월말에만 증가하는 부하",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
