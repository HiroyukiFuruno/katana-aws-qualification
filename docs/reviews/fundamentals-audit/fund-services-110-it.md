## fund-services-110
- locale: it
- revision: 3
- correct: C,D
- asset SHA: 0a7fd6d435342be4a16b65cfbc1285f8ac6ef1c42a726e7a8225c7d635322c22
- question SHA: 834d14959d34812bafb1226c49c5916b330eb1881790dc1f2ff34b4e96608970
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
- locale reading judgement: it は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "Organizzare chi elabora cosa e quando.",
      "explanation": "Questo fornisce gli elementi per decidere il metodo di esecuzione."
    },
    {
      "id": "B",
      "text": "Verificare la forma dei dati e il metodo di ricerca.",
      "explanation": "Questo è necessario per selezionare l’archiviazione e il database."
    },
    {
      "id": "C",
      "text": "Scegliere prima i servizi conosciuti e adattare successivamente i requisiti a essi.",
      "explanation": "Scomporre e confrontare prima i requisiti."
    },
    {
      "id": "D",
      "text": "Assegnare sempre tutte le responsabilità a un unico servizio.",
      "explanation": "Considerare la combinazione di servizi per responsabilità."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-services-110",
  "objectiveId": "composition",
  "prompt": "Il team di sviluppo del servizio di consegna archivia le immagini ricevute dai corrieri e crea una funzionalità per cercare la cronologia delle consegne tramite il numero di tracciamento. Scegliere due opzioni errate come passaggi per selezionare i servizi AWS.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "title": "Combinazione: scomporre i requisiti per responsabilità",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
