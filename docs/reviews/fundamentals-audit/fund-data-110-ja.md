## fund-data-110
- locale: ja
- revision: 3
- correct: B
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: c92538c4d00b26f3b5e2d9099afeb037ebee562f367c4334239f702080e01ae7
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもsource codeのtokenを失効・交換しSecrets Managerからruntime取得する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "トークンはSecrets Managerに保存され、注文アプリケーションが実行ロールで取得している。",
      "explanation": "アプリケーションのコードと秘密情報を分け、実行ロールで取得範囲を制御できます。"
    },
    {
      "id": "B",
      "text": "トークンが平文の定数としてソースコードに記録され、リポジトリの変更履歴にも残っている。",
      "explanation": "履歴を閲覧できる人がトークンを取得した可能性があります。発行元で失効させ、新しいトークンへ切り替えます。新しいトークンはSecrets Managerに保存し、アプリケーションには実行ロールで取得させます。"
    },
    {
      "id": "C",
      "text": "APIのエラーをログに残すときに、トークンそのものを記録する欄を除いている。",
      "explanation": "障害対応に必要な記録を保ちつつ、ログからトークンが漏れる経路を減らしています。"
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-110",
  "objectiveId": "secrets",
  "prompt": "運用担当者が、外部APIのトークンを使う注文アプリケーションを点検しています。トークンを安全に管理するため、優先して修正する箇所を1つ選んでください。",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Secrets Manager User Guide",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "title": "秘密情報の保存",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
