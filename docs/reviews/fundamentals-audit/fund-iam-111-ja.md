## fund-iam-111
- locale: ja
- revision: 4
- correct: A,E
- asset SHA: 03c84c41b7a67a8d6a649e91ed8384edcea17809600c9c03f733f07814a29830
- question SHA: a18425bfd9ef68791e042787d61b7a854ea692fd8fef9afe1d6ae66013c1a487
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
- condition-change: 条件変更: 入出力を画像へ変えても、bucket/prefix・必要操作・temporary roleへ限定し個人keyを共有しない。
- locale reading judgement: ja は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "全バケットへの削除を常に許可する。",
      "explanation": "必要な対象とアクションへ絞るべきです。"
    },
    {
      "id": "B",
      "text": "入力と出力に使うS3バケットとプレフィックスを特定する。",
      "explanation": "対象リソースを限定します。"
    },
    {
      "id": "C",
      "text": "ジョブ用ロールに必要な操作だけを与える。",
      "explanation": "最小権限に沿います。"
    },
    {
      "id": "D",
      "text": "一時認証情報を使えるロールを検討する。",
      "explanation": "長期キーの配布を避けます。"
    },
    {
      "id": "E",
      "text": "開発者個人のアクセスキーをジョブ設定へコピーする。",
      "explanation": "個人キー共有は追跡と失効を損ねます。"
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-iam-111",
  "objectiveId": "least-privilege",
  "prompt": "開発担当者は、CSV取り込みジョブに、S3の入力バケットにあるCSVの読み取りと、出力バケットへの結果の書き込みだけを許可します。権限の付与方法として誤っているものを2つ選んでください。",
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
