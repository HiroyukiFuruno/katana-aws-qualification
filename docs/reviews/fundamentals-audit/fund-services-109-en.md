## fund-services-109
- locale: en
- revision: 3
- correct: A,E
- asset SHA: 6b4647aaacadf68b8b94bfdd26667107fa104b9fc0c8f9546d90b104d3e9a4a7
- question SHA: a2f41b5571bc43a9b209e7885a33cb176e4e281e9a1470d68ab34a2f6d96a9b9
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: OS常駐処理を要求するならS3単独は不適、到着イベントの短時間変換を外すならLambda選定は設問外。検索がキー中心ならDynamoDB、IAMは写真保存先ではなく認可に限定する。
- locale reading judgement: en は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "Store the original photos in an IAM policy.",
      "explanation": "An IAM policy defines access permissions."
    },
    {
      "id": "B",
      "text": "Store the original photos in S3.",
      "explanation": "Photos can be stored as objects."
    },
    {
      "id": "C",
      "text": "Compare Lambda transformation triggered by an arrival event.",
      "explanation": "It is suitable for short, event-driven processing."
    },
    {
      "id": "D",
      "text": "Choose the database based on the requirements for searching posts.",
      "explanation": "Compare the search method and consistency requirements."
    },
    {
      "id": "E",
      "text": "Run an OS-resident service using only S3.",
      "explanation": "S3 is not a compute execution environment."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-services-109",
  "objectiveId": "composition",
  "prompt": "The photo-sharing app development team stores posted photos, creates thumbnails when they are received, and enables users to search their posts. Choose two items that are incorrect as an AWS processing allocation.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS storage services overview",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
  },
  "title": "Combination: Break requirements down by role",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
