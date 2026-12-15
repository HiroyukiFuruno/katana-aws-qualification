## fund-iam-112
- locale: ja
- revision: 4
- correct: C,D
- asset SHA: 03c84c41b7a67a8d6a649e91ed8384edcea17809600c9c03f733f07814a29830
- question SHA: 5ef8697fc204684b395929016acacf83f72f096d29a309ddf1f068a7d74eb457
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
- condition-change: 条件変更: 業務を変えても保存主体と監査参照主体を分離し、主体/action/resource別に権限を限定する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "処理が行うアクションと対象リソースを洗い出す。",
      "explanation": "必要権限の根拠になります。"
    },
    {
      "id": "B",
      "text": "実行主体ごとにロールを分ける。",
      "explanation": "主体を分離し追跡できます。"
    },
    {
      "id": "C",
      "text": "障害調査を避けるため全操作を許可する。",
      "explanation": "過剰権限で影響範囲を広げます。"
    },
    {
      "id": "D",
      "text": "期限のない長期キーを共通設定に置く。",
      "explanation": "漏えい時の影響と失効管理の問題になります。"
    },
    {
      "id": "E",
      "text": "Denyと条件を含め実際のアクセスを検証する。",
      "explanation": "実効権限を確認できます。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-iam-112",
  "objectiveId": "least-privilege",
  "prompt": "購入処理を追加する開発担当者は、注文情報を保存する処理と、注文内容を参照する監査用の処理を別々に実行します。両方に権限を設計する際、誤っている方針を2つ選んでください。",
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
