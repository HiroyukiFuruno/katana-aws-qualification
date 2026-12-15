## fundamentals.cloud-concepts.checkpoint.on-demand.v1
- locale: ko
- revision: 3
- correct: A
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: 0c9468b930df2f5ba60664bc5df32d5aa05418a4bb26fd1476fc391876888a7b
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html=>https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が長期間一定なら購入形態比較が必要だが、需要変動時の従量利用は初期費用を抑える選択肢になる。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.on-demand.v1",
  "sectionId": "on-demand",
  "objectiveId": "cloud-1",
  "prompt": "회계 시스템 운영 담당자는 집계용 온디맨드 EC2를 월말 피크에 맞춘 동일한 대수로 매일 실행하고 있습니다. 평소에는 주문 집계 처리량이 적지만 월말에는 피크를 처리할 수 있는 대수가 필요합니다. 집계를 계속하면서 실행 시간에 따른 비용을 줄이는 방법을 하나 선택하세요.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "평소와 월말의 처리량을 측정하고, 평소에는 필요한 대수만 실행한 뒤 월말 집계 전에 대수를 늘린다.",
      "explanation": "시기별 처리량을 기준으로 조정하면 월말에 필요한 대수를 확보하면서 평소의 불필요한 실행을 줄일 수 있습니다."
    },
    {
      "id": "B",
      "text": "월말에 필요한 대수로 평소에도 계속 실행한다.",
      "explanation": "평소에도 피크와 같은 대수를 실행하므로 불필요한 인스턴스 사용 요금이 계속 발생합니다."
    },
    {
      "id": "C",
      "text": "처리량을 측정하지 않고 모든 EC2를 더 큰 인스턴스 유형으로 변경한다.",
      "explanation": "인스턴스 유형을 크게 바꾸는 것만으로는 평소와 월말에 필요한 대수와 비용을 평가할 수 없습니다."
    },
    {
      "id": "D",
      "text": "평소에도 피크와 같은 대수를 실행하고 CPU 사용률이 낮아지면 인스턴스 사용 요금도 낮아진다고 생각한다.",
      "explanation": "온디맨드 EC2 인스턴스 사용 요금은 CPU 사용률이 낮다는 이유만으로 내려가지 않습니다."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS: 클라우드 컴퓨팅의 6가지 이점",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "필요할 때 프로비저닝하고 필요한 용량을 재검토하기",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
