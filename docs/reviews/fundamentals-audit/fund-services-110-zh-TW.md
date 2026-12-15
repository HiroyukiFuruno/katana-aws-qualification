## fund-services-110
- locale: zh-TW
- revision: 3
- correct: C,D
- asset SHA: 42ca6143c4ebdba4a34daf4507e30ef3104f8f69ed798cfadbaf36eb97ce918d
- question SHA: c38e842537418acc9a369b25f219f7460323015cbf894f69e60953932f520318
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
- locale reading judgement: zh-TW は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "整理由誰在何時處理什麼內容。",
      "explanation": "這會成為判斷執行方式的依據。"
    },
    {
      "id": "B",
      "text": "確認資料的形式與搜尋方式。",
      "explanation": "這是選擇儲存服務與資料庫所必要的資訊。"
    },
    {
      "id": "C",
      "text": "先選擇自己熟悉的服務，再讓需求配合這些服務。",
      "explanation": "先拆解並比較需求。"
    },
    {
      "id": "D",
      "text": "一定只讓一項服務承擔所有職責。",
      "explanation": "考慮依職責組合多項服務。"
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-services-110",
  "objectiveId": "composition",
  "prompt": "配送服務的開發團隊會儲存從配送人員收到的影像，並建立一項可依追蹤編號搜尋配送歷史記錄的功能。請選出兩項作為 AWS 服務選擇步驟時不正確的做法。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "title": "組合：按職責拆解需求",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
