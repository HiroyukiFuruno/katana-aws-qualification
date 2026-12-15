## fund-release-012
- locale: it
- revision: 2
- correct: B,E
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: bacc8c7aef0ce0e940d2fcace29048f703532374308ce4f0ed29be0f8bfd65a9
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Verifica se la versione precedente può leggere i dati scritti dalla versione aggiornata.",
      "explanation": "Questa verifica è necessaria per eseguire il rollback dell’applicazione."
    },
    {
      "id": "B",
      "text": "Ritieni che l’applicazione della versione precedente ripristini automaticamente anche le modifiche allo schema.",
      "explanation": "La distribuzione dell’applicazione non ripristina la struttura del database."
    },
    {
      "id": "C",
      "text": "Prepara una destinazione di ripristino e verifica che l’applicazione possa utilizzare i dati ripristinati.",
      "explanation": "Puoi verificare che la combinazione di dati e applicazione funzioni."
    },
    {
      "id": "D",
      "text": "Quando esegui il ripristino da un backup, decidi come gestire le nuove prenotazioni create dopo la creazione del backup.",
      "explanation": "I dati creati dopo il momento del ripristino potrebbero andare persi."
    },
    {
      "id": "E",
      "text": "Poiché la creazione del backup è riuscita, ometti la verifica della procedura di ripristino.",
      "explanation": "La sola esistenza di un backup non conferma la procedura di ripristino né il tempo necessario."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-012",
  "objectiveId": "release-4",
  "prompt": "Una versione aggiornata di un’API per le prenotazioni modifica anche la struttura dei dati. Il team operativo sta pianificando fino a che punto sia possibile ripristinare l’applicazione e i dati in caso di errore. Seleziona due idee errate.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Guida prescrittiva di AWS: modifiche allo schema del database",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "Distinguere il ripristino dell’applicazione da quello dei dati",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
