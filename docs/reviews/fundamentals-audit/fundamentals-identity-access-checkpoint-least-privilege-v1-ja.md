## fundamentals.identity-access.checkpoint.least-privilege.v1
- locale: ja
- revision: 2
- correct: D,A
- asset SHA: 03c84c41b7a67a8d6a649e91ed8384edcea17809600c9c03f733f07814a29830
- question SHA: fc9ad7d265d1b4ea188f2de92001fae1fcfbb3dd34336f1b459c2985719d0568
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力prefixやactionを変えてもexecution roleと必要範囲だけを許可し全AWS adminにはしない.
- locale reading judgement: ja は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.least-privilege.v1",
  "sectionId": "least-privilege",
  "objectiveId": "least-privilege",
  "prompt": "開発担当者は、S3の入力用プレフィックスから画像を読み、出力用プレフィックスに加工結果を書くLambda関数の権限を絞ります。適切な方針を2つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "D",
      "text": "必要なプレフィックスとアクションだけを許可する",
      "explanation": "対象リソースと操作を必要範囲へ絞ります。"
    },
    {
      "id": "A",
      "text": "実行ロールの一時認証情報を使う",
      "explanation": "長期キーの配布を避けます。"
    },
    {
      "id": "B",
      "text": "全AWSサービスの管理権限を与える",
      "explanation": "要件を超える過剰権限です。"
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "IAM best practices",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "最小権限と短命な認証情報",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
