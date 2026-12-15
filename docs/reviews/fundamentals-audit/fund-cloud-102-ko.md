## fund-cloud-102
- locale: ko
- revision: 3
- correct: B
- asset SHA: 982ee43bbd5c823431b5452d0744aba4546540c19a5dc5b2e13ef594f0332319
- question SHA: 2332f04d9c0e4c684c258737be83264901b01015b2b3e231205afc9c84a398a0
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 利用量を事前確定できる場合でもcapacity planningの意味は変わるが、cloudの可変支出との比較軸は維持。
- locale reading judgement: ko は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "남겨 둔 디스크와 저장 데이터의 요금을 확인한다.",
      "explanation": "컴퓨팅을 중지한 후에도 저장 리소스의 요금이 남을 수 있습니다."
    },
    {
      "id": "B",
      "text": "인스턴스를 중지했으므로 보존한 EBS 볼륨에도 요금이 발생하지 않는다.",
      "explanation": "온디맨드 EC2 인스턴스 사용 요금은 중지하면 발생하지 않지만, 보존한 EBS 볼륨에는 계속 요금이 발생합니다."
    },
    {
      "id": "C",
      "text": "재개에 필요한 데이터와 불필요한 리소스를 구분한다.",
      "explanation": "보존 목적을 확인하여 비용과 재개 요구 사항을 정리합니다."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-102",
  "objectiveId": "cloud-1",
  "prompt": "운영 담당자가 야간 배치용 온디맨드 EC2 인스턴스를 중지했습니다. 나중에 재개하기 위해 결과 데이터가 저장된 EBS 볼륨을 보존하고 있습니다. 중지 후 비용과 재개에 대비한 리소스 관리에 대해 잘못된 판단을 하나 선택하세요.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: 클라우드 컴퓨팅의 6가지 이점",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "중지 후 남는 비용",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
