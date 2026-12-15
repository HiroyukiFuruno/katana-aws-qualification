## fund-data-108
- locale: it
- revision: 2
- correct: B
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: aa1e5e50af59b236b99c83df96f5e1b3af7df606ce3dc24741afa20db7899b85
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: RTO/RPO目標を変えても分離restore後の時間・整合性確認を行う。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Misurare il tempo di ripristino e confrontarlo con l’RTO",
      "explanation": "In questo modo è possibile misurare concretamente il tempo necessario."
    },
    {
      "id": "B",
      "text": "Non verificare il numero di ordini dopo il ripristino",
      "explanation": "In questo modo non è possibile determinare la coerenza."
    },
    {
      "id": "C",
      "text": "Verificare il punto di ripristino e confrontarlo con l’RPO",
      "explanation": "In questo modo è possibile verificare fino a che punto è arrivato il ripristino."
    },
    {
      "id": "D",
      "text": "Definire una destinazione di ripristino isolata e testarla",
      "explanation": "Preparare prima una destinazione di ripristino che non influisca sull’ambiente di produzione."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-108",
  "objectiveId": "recovery",
  "prompt": "Il team operativo del servizio ordini verifica, in preparazione a un guasto, se è possibile ripristinare i dati degli ordini da un backup del database. Esistono obiettivi per il tempo di ripristino e per la quantità di dati che può essere persa. Seleziona una procedura errata per la verifica.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test di ripristino di AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Obiettivi di ripristino",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
