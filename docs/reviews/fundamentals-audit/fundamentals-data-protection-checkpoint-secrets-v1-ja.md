## fundamentals.data-protection.checkpoint.secrets.v1
- locale: ja
- revision: 2
- correct: D
- asset SHA: f5942b588f0c6700a6a7382c4caf4e76f6cf3c641570dac6d76a87e92b948294
- question SHA: e44d50d2a005cf36571a14650032e8e658838dd4a849049fa4a9009d27de45dc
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもSecrets Managerへ移し取得主体を限定し、ログから値を除く。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.secrets.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "秘密情報の保存、取得、表示を分離する",
  "prompt": "運用担当者が、注文アプリケーションで使う外部APIのトークンをソースコードとエラーログから見つけました。秘密情報の管理を改善する対応を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "secrets",
  "sectionId": "secrets",
  "application": "apply",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "ログを全員に公開して監視する",
      "explanation": "漏えい範囲を広げます。"
    },
    {
      "id": "B",
      "text": "別のソースファイルへ移す",
      "explanation": "平文の問題が残ります。"
    },
    {
      "id": "C",
      "text": "実行ロールを管理者にする",
      "explanation": "保存・表示の問題を解決しません。"
    },
    {
      "id": "D",
      "text": "Secrets Managerへ移し、取得主体を限定し、ログから値を除く",
      "explanation": "保存・取得・表示を分離できます。"
    }
  ],
  "source": {
    "label": "AWS Secrets Manager User Guide",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "learning": {
    "reason": "保存・取得・表示を分離できます。",
    "concept": "秘密情報"
  }
}
```
