## fundamentals.core-services.checkpoint.storage.v1
- locale: ja
- revision: 2
- correct: A
- asset SHA: 36724c903a8da8a5b5f0028d452bbfaf55224eb13d61625dbbc3f7df28e7e2ea
- question SHA: 07f74a330aa2b9356e462944add383fa7bcdf9336170c57133bf3fc44541ff9e
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: OSディスクとして接続・低レベルブロックI/Oが必要ならEBSを比較する。キーで共有し永続オブジェクトとして読む条件ではAが成立する。
- locale reading judgement: ja は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.storage.v1",
  "sectionId": "storage",
  "objectiveId": "storage",
  "prompt": "開発者は、複数の処理が同じ画像をファイル名に相当するキーで読み取れるようにします。OSのディスクとして接続する必要はありません。要件に合う保存先を1つ選んでください。",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "S3のオブジェクトとして保存する",
      "explanation": "共有する画像をキーで扱えます。"
    },
    {
      "id": "B",
      "text": "各EC2のEBSへコピーする",
      "explanation": "個別コピーの管理が必要になります。"
    },
    {
      "id": "C",
      "text": "Lambdaの一時領域だけに保存する",
      "explanation": "永続共有保存先ではありません。"
    },
    {
      "id": "D",
      "text": "RDSへ必ず分割保存する",
      "explanation": "画像保存にRDBを必須にはできません。"
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Amazon S3 User Guide",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "保存: オブジェクトか接続ディスクか",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
