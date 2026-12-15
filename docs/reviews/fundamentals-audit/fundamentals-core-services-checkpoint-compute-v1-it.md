## fundamentals.core-services.checkpoint.compute.v1
- locale: it
- revision: 2
- correct: D
- asset SHA: 0a7fd6d435342be4a16b65cfbc1285f8ac6ef1c42a726e7a8225c7d635322c22
- question SHA: 047ec21eaa60685da2e6390021371d30fec36d58e2055600c9277f7635b1473c
- source URLs: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display sources: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html=>https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 長時間処理またはOSの詳細管理が必要ならLambda前提は変わり、EC2等を比較する。短時間かつS3到着イベント・OS管理不要の条件ではDが成立する。
- locale reading judgement: it は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.compute.v1",
  "sectionId": "compute",
  "objectiveId": "compute",
  "prompt": "Uno sviluppatore deve eseguire una breve trasformazione solo quando un file arriva in S3. Scegli un modo per eseguirla senza che il team debba gestire il sistema operativo.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "Eseguire Lambda in risposta a un evento S3",
      "explanation": "Ciò consente l’elaborazione basata su eventi senza gestire il sistema operativo di un server."
    },
    {
      "id": "A",
      "text": "Accedere manualmente a EC2 ed eseguirla",
      "explanation": "La gestione manuale del sistema operativo non soddisfa i requisiti."
    },
    {
      "id": "B",
      "text": "Usare S3 come ambiente di esecuzione",
      "explanation": "S3 è un servizio di storage."
    },
    {
      "id": "C",
      "text": "Salvare i comandi in DynamoDB",
      "explanation": "DynamoDB non è un ambiente per l’esecuzione dei comandi."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS Lambda con Amazon S3",
    "url": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Calcolo: chi gestisce l’ambiente di esecuzione",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
