## fund-iam-106
- locale: zh-CN
- revision: 4
- correct: A
- asset SHA: 7d3b703cc94c68344815c1db8dd81a0581fe84bd7ac29c612faba58890f0d5f6
- question SHA: 137d190d28166603e9d232020107805fe03a7826a21e7d0170f387affeeb34c0
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: Principalを人からrole/application/AWS serviceへ変えても、principalはアクセス主体を表す。
- locale reading judgement: zh-CN は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "主体只存在于人员中，EC2 上运行的应用程序不存在主体。",
      "explanation": "应用程序也是使用角色凭证发送请求的主体。"
    },
    {
      "id": "B",
      "text": "先确定执行操作的主体，再授予权限。",
      "explanation": "设计授权时不要使主体含糊不清。"
    },
    {
      "id": "C",
      "text": "不要让人员和应用程序共享同一个长期密钥。",
      "explanation": "必须分离并跟踪各个主体。"
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-106",
  "objectiveId": "principal-role",
  "prompt": "请选择一项关于人员执行控制台操作和 EC2 上应用程序操作主体的错误说明。",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS IAM 主体",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"
  },
  "title": "主体与角色引入条件",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
