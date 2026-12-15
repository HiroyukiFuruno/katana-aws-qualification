## fund-services-109
- locale: it
- revision: 3
- correct: A,E
- asset SHA: 0a7fd6d435342be4a16b65cfbc1285f8ac6ef1c42a726e7a8225c7d635322c22
- question SHA: a7c33aee7459479d47c160b6d87491e1b8b4dffbaf6f5bf4e31ad1ccfca43965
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
- locale reading judgement: it は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "Salvare le foto originali in una policy IAM.",
      "explanation": "Una policy IAM definisce le autorizzazioni di accesso."
    },
    {
      "id": "B",
      "text": "Salvare le foto originali in S3.",
      "explanation": "Le foto possono essere archiviate come oggetti."
    },
    {
      "id": "C",
      "text": "Confrontare una trasformazione Lambda attivata da un evento di arrivo.",
      "explanation": "È adatta per un’elaborazione breve e basata sugli eventi."
    },
    {
      "id": "D",
      "text": "Scegliere il database in base ai requisiti di ricerca dei post.",
      "explanation": "Confrontare il metodo di ricerca e i requisiti di coerenza."
    },
    {
      "id": "E",
      "text": "Eseguire un servizio residente nel sistema operativo usando solo S3.",
      "explanation": "S3 non è un ambiente di esecuzione per il calcolo."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-services-109",
  "objectiveId": "composition",
  "prompt": "Il team di sviluppo di un’app per la condivisione di foto archivia le foto pubblicate, crea miniature quando le riceve e consente agli utenti di cercare i propri post. Scegliere due opzioni errate nella suddivisione dell’elaborazione in AWS.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Panoramica dei servizi di archiviazione AWS",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
  },
  "title": "Combinazione: scomporre i requisiti per responsabilità",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
