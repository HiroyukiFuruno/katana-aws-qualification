## fund-cloud-112
- locale: ja
- revision: 4
- correct: B,C
- asset SHA: 066d46e8e0ab1d5a32afdd0ccf354a67ba3623835415ec9c23c65d43d9301688
- question SHA: 78c5fc48841a1f65d01b5195123c67ba94b9ac6af897d8088a2e4de232c0d889
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを変えても、障害検知・復旧・複数AZの設計を信頼性柱の観点で比較する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "注文集中への容量対策と、AZ-a停止への可用性対策を分けて考える。",
      "explanation": "容量と障害範囲は異なる目的です。"
    },
    {
      "id": "B",
      "text": "計算能力を増やせば、計算資源をすべてAZ-aに置いても、AZ-aの停止中に注文受付を継続できる。",
      "explanation": "同じAZの計算資源を増やしても、そのAZの停止中に使える計算資源は残りません。"
    },
    {
      "id": "C",
      "text": "複数AZに配置すれば、増える運用負担や費用は検討しなくてよい。",
      "explanation": "複数AZへの配置で増える資源、運用負担、費用も比較する必要があります。"
    },
    {
      "id": "D",
      "text": "容量不足のリスクと、AZ-aが停止しても注文を受けられる条件を構成ごとに確かめる。",
      "explanation": "負荷の集中とAZの停止を別々に評価すると、各構成でどこまで注文受付を継続できるか比較できます。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cloud-112",
  "objectiveId": "cloud-4",
  "prompt": "運用チームは、セール中の注文集中に対応し、AZ-aが停止しても注文受付を続けられる構成を検討します。この要件に対する判断として、誤っている説明を2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Reliability Pillar",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "負荷と障害の区別",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
