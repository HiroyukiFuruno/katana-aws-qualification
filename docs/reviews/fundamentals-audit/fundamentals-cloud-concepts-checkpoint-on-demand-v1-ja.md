## fundamentals.cloud-concepts.checkpoint.on-demand.v1
- locale: ja
- revision: 3
- correct: A
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: c15c2a59b27f132e0d229da1daf584ca935cff7f149411f72d58f1cadde959a0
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.on-demand.v1",
  "sectionId": "on-demand",
  "objectiveId": "cloud-1",
  "prompt": "経理システムの運用担当者は、集計用のオンデマンドEC2を月末のピークに合わせて毎日同じ台数で稼働させています。平常時は注文集計の処理量が少なく、月末にはピークに対応できる台数が必要です。集計を続けながら稼働時間に応じた費用を抑える方法を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "平常時と月末の処理量を測り、平常時は必要な台数だけ稼働させ、月末の集計前に台数を増やす。",
      "explanation": "時期ごとの処理量を基準に調整すれば、月末に必要な台数を確保しながら、平常時の余分な稼働を減らせます。"
    },
    {
      "id": "B",
      "text": "月末に必要な台数で、平常時も稼働させ続ける。",
      "explanation": "平常時にもピーク時と同じ台数を稼働させるため、余分なインスタンスの使用料が続きます。"
    },
    {
      "id": "C",
      "text": "処理量を測らず、すべてのEC2をより大きなインスタンスタイプに変更する。",
      "explanation": "大きなインスタンスタイプに変えるだけでは、平常時と月末に必要な台数や費用を評価できません。"
    },
    {
      "id": "D",
      "text": "平常時もピーク時と同じ台数を稼働させ、CPU使用率が下がればインスタンスの使用料も下がると考える。",
      "explanation": "オンデマンドEC2のインスタンス使用料は、CPU使用率が低いという理由だけでは下がりません。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "必要なときに用意し、必要量を見直す",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
