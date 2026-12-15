## fundamentals.core-services.checkpoint.composition.v1
- locale: ja
- revision: 2
- correct: B,C
- asset SHA: 36724c903a8da8a5b5f0028d452bbfaf55224eb13d61625dbbc3f7df28e7e2ea
- question SHA: 7e78806615be5c9c0eb28ec5ed34febd6720fb7d287ebb06e8873309e077b6a4
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 画像変換が必要なら計算サービスを別責務で追加し、注文がリレーショナル結合中心ならRDSを比較する。画像保存をS3、検索をDB要件比較へ分ける条件ではB/Cが成立する。
- locale reading judgement: ja は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.composition.v1",
  "sectionId": "composition",
  "objectiveId": "composition",
  "prompt": "ECサイトの開発チームは、商品の画像を保存・変換する機能と、担当者が注文を検索する機能を設計しています。画像の保存と注文の検索に、それぞれ適切な役割分担を2つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "B",
      "text": "画像保存をS3オブジェクトに割り当てる",
      "explanation": "画像をキーで保存・参照できます。"
    },
    {
      "id": "C",
      "text": "注文検索をRDSまたはDynamoDBの要件として比較する",
      "explanation": "検索特性をDB選定の入力にします。"
    },
    {
      "id": "A",
      "text": "全要件をEBS上の手作業ファイルへ集約する",
      "explanation": "保存形と問い合わせの違いを無視しています。"
    },
    {
      "id": "D",
      "text": "画像変換をDB検索機能だけで実行する",
      "explanation": "変換は計算処理の責務です。"
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "組み合わせ: 要件を役割へ分解する",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
