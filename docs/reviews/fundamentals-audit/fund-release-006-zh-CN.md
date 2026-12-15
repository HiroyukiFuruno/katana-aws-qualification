## fund-release-006
- locale: zh-CN
- revision: 2
- correct: B,E
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: 14a0f4da4403ac1959d1dd754e8027da2d0b18b053fbfa02ec1d6e8cfbcccaf4
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "分别确认更新版本和之前版本的配送登记成功率",
      "explanation": "这样可以发现会影响用户的处理失败。"
    },
    {
      "id": "B",
      "text": "由于整体平均值稳定，所以判断没有异常",
      "explanation": "仅限于部分范围的失败无法通过整体平均值捕捉。"
    },
    {
      "id": "C",
      "text": "如果失败满足中止条件，就停止切换到更新版本",
      "explanation": "这样可以在不扩大影响范围的情况下调查原因。"
    },
    {
      "id": "D",
      "text": "让负责人确认恢复步骤和异常开始的时间",
      "explanation": "这有助于做出恢复判断并开展后续调查。"
    },
    {
      "id": "E",
      "text": "排除失败的处理，持续发布直到成功率恢复",
      "explanation": "将失败从统计中排除会使其对用户的影响不可见。"
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-006",
  "objectiveId": "release-2",
  "prompt": "Delivery API 的更新版本正在处理部分生产流量。API 的整体平均响应时间保持稳定，但只有更新版本的配送登记失败增加了。在这种情况下，请选择两项错误的判断。",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 警报和回滚的配置",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "被整体平均值掩盖的失败",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
