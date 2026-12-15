## fund-services-109
- locale: ja
- revision: 3
- correct: A,E
- asset SHA: 36724c903a8da8a5b5f0028d452bbfaf55224eb13d61625dbbc3f7df28e7e2ea
- question SHA: 41bf9779bdb75bc6d9dcc4b7aa74eeda891962afad3c95a56b1f0d57936bb43a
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
- locale reading judgement: ja は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fund-services-109",
  "objectiveId": "composition",
  "sectionId": "composition",
  "prompt": "写真共有アプリの開発チームは、投稿された写真を保管し、受け取った時点でサムネイルを作り、利用者が投稿を検索できるようにします。AWSでの処理の分担として誤っているものを2つ選んでください。",
  "choices": [
    {
      "id": "A",
      "text": "原本写真をIAMポリシーへ保存する。",
      "explanation": "IAMポリシーはアクセス許可の定義です。"
    },
    {
      "id": "B",
      "text": "原本写真をS3へ保存する。",
      "explanation": "写真をオブジェクトとして保管できます。"
    },
    {
      "id": "C",
      "text": "到着イベントを契機にLambda変換を比較する。",
      "explanation": "イベント駆動の短い処理に合います。"
    },
    {
      "id": "D",
      "text": "投稿の検索要件からDBを選ぶ。",
      "explanation": "検索方式と整合性を比較します。"
    },
    {
      "id": "E",
      "text": "S3だけでOS常駐サービスを実行する。",
      "explanation": "S3は計算実行環境ではありません。"
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "source": {
    "label": "AWS storage services overview",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
  },
  "revision": 3,
  "category": "fundamentals.core-services",
  "version": "2026-11-rebuild",
  "title": "組み合わせ: 要件を役割へ分解する",
  "unitId": "fundamentals.core-services",
  "selectionPolarity": "incorrect",
  "requiredChoices": 2,
  "application": "apply",
  "learning": {
    "reason": "IAMポリシーはアクセス許可の定義です。 S3は計算実行環境ではありません。",
    "concept": "受信・保存・変換・検索を別責務として扱う。"
  }
}
```
