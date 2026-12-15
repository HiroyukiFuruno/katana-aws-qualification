## fund-iam-110
- locale: ja
- revision: 4
- correct: B,D
- asset SHA: 03c84c41b7a67a8d6a649e91ed8384edcea17809600c9c03f733f07814a29830
- question SHA: 4564058c90bd7445bf011a4081db3c5e0f1a276b01008971e22a3008ba9e688d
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "必要なアクションと入力・出力リソースを具体化する。",
      "explanation": "要件を権限へ落とし込みます。"
    },
    {
      "id": "B",
      "text": "動作確認のため全リソースへの管理者権限を渡す。",
      "explanation": "必要範囲を超える過剰権限です。"
    },
    {
      "id": "C",
      "text": "ジョブ主体に必要なロールだけを割り当てる。",
      "explanation": "主体ごとに権限を分離します。"
    },
    {
      "id": "D",
      "text": "一つの長期アクセスキーを全員と全アプリで共有する。",
      "explanation": "主体の追跡と失効ができません。"
    },
    {
      "id": "E",
      "text": "実際の利用を見て権限を見直す。",
      "explanation": "未使用権限を縮小できます。"
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-iam-110",
  "objectiveId": "least-privilege",
  "prompt": "運用担当者は、毎日実行するCSV取り込みジョブが、入力先からファイルを読み、処理結果だけを書けるようにします。最小権限を満たす設計として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "IAM best practices",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "最小権限と短命な認証情報",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
