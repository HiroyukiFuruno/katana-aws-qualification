## fund-services-110
- locale: ja
- revision: 3
- correct: C,D
- asset SHA: 36724c903a8da8a5b5f0028d452bbfaf55224eb13d61625dbbc3f7df28e7e2ea
- question SHA: 248b1ce2d9ab4fc18d1d4e46182347be00fc3f21701ccbca54076b0ac7b3c06f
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
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: 追跡番号の単純キー検索だけならDynamoDBも候補だが、要件を先に分解する手順は維持。画像保存と履歴検索の責務を一サービスへ固定する条件はない。
- locale reading judgement: ja は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fund-services-110",
  "objectiveId": "composition",
  "sectionId": "composition",
  "prompt": "配送サービスの開発チームは、配達員から届く画像を保管し、配送履歴を追跡番号で検索する機能を作ります。AWSサービスを選ぶ手順として誤っているものを2つ選んでください。",
  "choices": [
    {
      "id": "A",
      "text": "誰が何をいつ処理するかを整理する。",
      "explanation": "実行方式の判断材料になります。"
    },
    {
      "id": "B",
      "text": "データの形と検索方法を確認する。",
      "explanation": "保存とDB選定に必要です。"
    },
    {
      "id": "C",
      "text": "先に知っているサービスを選び、要件を後から合わせる。",
      "explanation": "要件を先に分解して比較します。"
    },
    {
      "id": "D",
      "text": "1サービスだけで全責務を必ず担わせる。",
      "explanation": "責務ごとの組み合わせを検討します。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "revision": 3,
  "category": "fundamentals.core-services",
  "version": "2026-11-rebuild",
  "title": "組み合わせ: 要件を役割へ分解する",
  "unitId": "fundamentals.core-services",
  "selectionPolarity": "incorrect",
  "requiredChoices": 2,
  "application": "integrate",
  "learning": {
    "reason": "要件を先に分解して比較します。 責務ごとの組み合わせを検討します。",
    "concept": "受信・保存・変換・検索を別責務として扱う。"
  }
}
```
