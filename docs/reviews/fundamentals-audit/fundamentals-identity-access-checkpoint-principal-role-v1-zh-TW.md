## fundamentals.identity-access.checkpoint.principal-role.v1
- locale: zh-TW
- revision: 2
- correct: D
- asset SHA: 398742e9280b5532858e72e09ccd9b8ecce17a0a4ef48ad4a9e879ad438e348c
- question SHA: 7a1a00f61290c2ba64f5bb22e94debd31a42a11b607d9fa0881e38948c10b4f0
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: batch時間を変えてもtrusted role assumeとtemporary credentials、必要S3操作限定を維持する。
- locale reading judgement: zh-TW は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.principal-role.v1",
  "sectionId": "principal-role",
  "objectiveId": "principal-role",
  "prompt": "運維人員允許在 AWS 上執行的批次，僅在其執行的 3 小時內寫入 S3。請選擇一種符合此需求的權限授予方式。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "批次主體擔任受信任的角色，並使用暫時憑證僅執行所需的 S3 操作。",
      "explanation": "可以將信任條件、權限和期間分開管理。"
    },
    {
      "id": "A",
      "text": "向所有開發人員發放永久管理員金鑰。",
      "explanation": "這是過度授權且長期有效的共用憑證。"
    },
    {
      "id": "B",
      "text": "將 S3 公開為允許匿名寫入。",
      "explanation": "無法限定主體和目標。"
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS IAM 角色",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "主體與擔任角色的條件",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
