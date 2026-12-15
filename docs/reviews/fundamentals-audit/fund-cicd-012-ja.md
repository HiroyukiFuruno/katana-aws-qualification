## fund-cicd-012
- locale: ja
- revision: 5
- correct: B,D
- asset SHA: 55c2027521b37a6e86fb4276bfac6820cd71c01ccb097dcfd58d5f8fe7b2a820
- question SHA: 2c878e3c374c891228004ddb67640151f5ebd8f9ac5bb82bf6a28c0bf21a855e
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: deployment strategyを変えてもCodeDeploy deployment configurationのtraffic/health条件を確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "検証した同じ成果物を本番の一部に配布し、事前に定めた基準を満たした場合だけ公開範囲を広げる。",
      "explanation": "同じ成果物を使えば検証との一致を保てます。公開範囲を限定すると、異常の影響が広がりにくくなります。"
    },
    {
      "id": "B",
      "text": "予定どおり公開するため、基準を超えたあとで許容エラー率の上限を引き上げる。",
      "explanation": "本番への展開前に決めた中止条件を結果に合わせて緩めると、利用者への影響を抑えられなくなります。"
    },
    {
      "id": "C",
      "text": "合格条件、失敗時の担当者、ログの保存先、再実行の手順を事前に記録する。",
      "explanation": "停止と再実行の判断を、担当者が変わっても同じ手順で行えます。"
    },
    {
      "id": "D",
      "text": "検査の失敗ログと、正常に稼働していたリリースの成果物を消してから配布し直す。",
      "explanation": "原因を調べる記録と、切り戻しに使える成果物が失われます。"
    },
    {
      "id": "E",
      "text": "基準未達なら公開範囲の拡大を止め、原因を修正したあとに同じ条件で検査する。",
      "explanation": "同じ基準で結果を確認でき、再び進めるかを判断できます。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-012",
  "objectiveId": "cicd-4",
  "prompt": "運用担当者は、新しいビルド成果物を本番の一部へ展開し、検査済みの同じ成果物を使いながら影響を抑えて公開範囲を広げます。この展開方法として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 5,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy deployment configurations",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
  },
  "title": "段階的昇格の運用",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
