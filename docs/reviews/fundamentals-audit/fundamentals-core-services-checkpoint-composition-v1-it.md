## fundamentals.core-services.checkpoint.composition.v1
- locale: it
- revision: 2
- correct: B,C
- asset SHA: 0a7fd6d435342be4a16b65cfbc1285f8ac6ef1c42a726e7a8225c7d635322c22
- question SHA: d76ff8bcfe169cd2abe535a4d3b1a470ef3a603428b46b84b7a0fb1300f4f0fc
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
- locale reading judgement: it は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.composition.v1",
  "sectionId": "composition",
  "objectiveId": "composition",
  "prompt": "Un team di sviluppo di e-commerce sta progettando funzioni per archiviare e trasformare le immagini dei prodotti e per consentire al personale di cercare gli ordini. Scegliere due modi appropriati di suddividere rispettivamente le responsabilità dell'archiviazione delle immagini e della ricerca degli ordini.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "B",
      "text": "Assegnare l'archiviazione delle immagini agli oggetti S3",
      "explanation": "Le immagini possono essere archiviate e recuperate tramite una chiave."
    },
    {
      "id": "C",
      "text": "Confrontare la ricerca degli ordini con i requisiti di RDS o DynamoDB",
      "explanation": "Usare le caratteristiche della ricerca come input per la selezione del database."
    },
    {
      "id": "A",
      "text": "Concentrare tutti i requisiti in file gestiti manualmente su EBS",
      "explanation": "Questo ignora la differenza tra formati di archiviazione e query."
    },
    {
      "id": "D",
      "text": "Eseguire la trasformazione delle immagini usando solo la funzionalità di ricerca del database",
      "explanation": "La trasformazione è una responsabilità dell'elaborazione."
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
  "title": "Combinazione: suddividere i requisiti in responsabilità",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
