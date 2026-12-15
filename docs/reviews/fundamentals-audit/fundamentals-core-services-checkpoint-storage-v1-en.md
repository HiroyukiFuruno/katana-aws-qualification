## fundamentals.core-services.checkpoint.storage.v1
- locale: en
- revision: 2
- correct: A
- asset SHA: 6b4647aaacadf68b8b94bfdd26667107fa104b9fc0c8f9546d90b104d3e9a4a7
- question SHA: 7954c533f4a1e18c91cfd3009b09fe26a4adf07c26e8f11e57250e0517cfcddc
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
- locale reading judgement: en は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.storage.v1",
  "sectionId": "storage",
  "objectiveId": "storage",
  "prompt": "A developer needs multiple processes to read the same image using a key corresponding to its file name. It does not need to be connected as an OS disk. Choose one storage destination that meets the requirements.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Store it as an S3 object",
      "explanation": "The shared image can be handled using a key."
    },
    {
      "id": "B",
      "text": "Copy it to each EC2 instance’s EBS",
      "explanation": "Managing individual copies will be necessary."
    },
    {
      "id": "C",
      "text": "Store it only in Lambda’s temporary storage",
      "explanation": "This is not a persistent shared storage destination."
    },
    {
      "id": "D",
      "text": "Always split and store it in RDS",
      "explanation": "An RDB is not required for image storage."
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
  "title": "Storage: Object or attached disk",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
