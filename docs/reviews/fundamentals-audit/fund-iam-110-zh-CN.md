## fund-iam-110
- locale: zh-CN
- revision: 4
- correct: B,D
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: 0fe32338cf8b51f52d3da634fcd4f4404607a0f5bdc229aca776925c3b3b64e5
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: CSVの頻度やprefixを変えても、必要action/resourceへの最小権限と共有長期key回避は維持する。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "明确所需的操作以及输入和输出资源。",
      "explanation": "将需求落实为权限。"
    },
    {
      "id": "B",
      "text": "为了验证运行情况，授予对所有资源的管理员权限。",
      "explanation": "这超出了必要范围，属于过度授权。"
    },
    {
      "id": "C",
      "text": "仅为作业主体分配所需的角色。",
      "explanation": "按主体分离权限。"
    },
    {
      "id": "D",
      "text": "让所有人员和所有应用共享一个长期访问密钥。",
      "explanation": "无法追踪主体，也无法撤销该密钥。"
    },
    {
      "id": "E",
      "text": "根据实际使用情况重新审查权限。",
      "explanation": "可以缩减未使用的权限。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-iam-110",
  "objectiveId": "least-privilege",
  "prompt": "运维人员配置一个每天运行的 CSV 导入作业，使其能够从输入位置读取文件，并且只能写入处理结果。请选择两个不符合最小权限设计的选项。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "IAM 最佳实践",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "最小权限与短期凭证",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
