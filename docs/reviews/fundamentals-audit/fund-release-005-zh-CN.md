## fund-release-005
- locale: zh-CN
- revision: 3
- correct: B,C
- asset SHA: 71fcff02f17434ac62130e2c44a68321031457029aeb03a00c607dbf8a87fd7f
- question SHA: 1d02a46520df0804a6b5deca8ac9d5d0bbc85d1bc33c306248286f9505ea6419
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
      "text": "不扩大发布范围，检查日志和测量路径，然后重新测量新版本的订单完成率。",
      "explanation": "恢复测量后，才能判断是否满足逐步扩大发布范围的条件。"
    },
    {
      "id": "B",
      "text": "由于没有记录新版本的订单完成率，因此判断它没有低于下限。",
      "explanation": "没有测量值就无法与下限进行比较。"
    },
    {
      "id": "C",
      "text": "如果整体订单完成率达到下限，就认为新版本也达到下限，并切换剩余流量。",
      "explanation": "新版本只处理全部请求的 5%，其失败可能被旧版本处理请求的成功结果掩盖。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-release-005",
  "objectiveId": "release-2",
  "prompt": "负责更新订单 API 的运营人员已将生产请求的 5% 发送到新版本。日志确认新版本正在处理请求，但无法测量新版本的订单完成率。要扩大发布范围，新版本的订单完成率必须达到预先设定的下限。此时哪些判断是错误的？请选择两项。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "observation-abort",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS CodeDeploy 警报和回滚的配置",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-groups-configure-advanced-options.html"
  },
  "title": "监控数据不足时",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
