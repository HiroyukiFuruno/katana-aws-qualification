## fundamentals.core-services.checkpoint.storage.v1
- locale: it
- revision: 2
- correct: A
- asset SHA: 0a7fd6d435342be4a16b65cfbc1285f8ac6ef1c42a726e7a8225c7d635322c22
- question SHA: 062a7c6bde0b2a7fadd3b9417eec31d1da31b34eef82d067507ba0f54029b1a8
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
- locale reading judgement: it は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.storage.v1",
  "sectionId": "storage",
  "objectiveId": "storage",
  "prompt": "Uno sviluppatore deve consentire a più processi di leggere la stessa immagine usando una chiave corrispondente al nome del file. Non è necessario collegarla come disco del sistema operativo. Scegli un’archiviazione che soddisfi i requisiti.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Memorizzarla come oggetto S3",
      "explanation": "L’immagine condivisa può essere gestita usando una chiave."
    },
    {
      "id": "B",
      "text": "Copiarla nell’EBS di ogni istanza EC2",
      "explanation": "Sarà necessario gestire le singole copie."
    },
    {
      "id": "C",
      "text": "Memorizzarla solo nello storage temporaneo di Lambda",
      "explanation": "Non è una destinazione di storage condiviso persistente."
    },
    {
      "id": "D",
      "text": "Dividerla sempre e memorizzarla in RDS",
      "explanation": "Un database relazionale non è obbligatorio per l’archiviazione delle immagini."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Guida per l’utente di Amazon S3",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Storage: oggetto o disco collegato",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
