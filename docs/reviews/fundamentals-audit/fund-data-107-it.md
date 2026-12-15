## fund-data-107
- locale: it
- revision: 3
- correct: A,B
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 338c1ccf4ff52219fa52111e842fb857c4c9a61764df2be6d3c1a9142415749c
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
- condition-change: 条件変更: backup成功通知を変えてもrestore可能性、分離テスト、上書き回避を実測する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Salvare la notifica di esito positivo e terminare.",
      "explanation": "La sola creazione riuscita non dimostra l’utilizzabilità."
    },
    {
      "id": "B",
      "text": "Eseguire un ripristino incondizionato sovrascrivendo il database di produzione.",
      "explanation": "Non è una procedura di test sicura."
    },
    {
      "id": "C",
      "text": "Eseguire il ripristino in una destinazione isolata e verificare l’integrità e la connettività dell’applicazione.",
      "explanation": "È possibile verificarlo mediante un ripristino effettivo e una verifica dell’utilizzabilità."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-107",
  "objectiveId": "recovery",
  "prompt": "Il processo AWS Backup è riuscito. Seleziona due passaggi successivi errati per verificare la possibilità di ripristino.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test di ripristino di AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Test di ripristino",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
