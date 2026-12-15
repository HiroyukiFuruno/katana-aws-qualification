## fundamentals.release-rollback.checkpoint.database-recovery.v1
- locale: it
- revision: 2
- correct: C,D
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: fd1e0eb534dfd62ef8374bef0f0faaa1cbc40dc3fa17b3baf778163957d101da
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.database-recovery.v1",
  "sectionId": "database-recovery",
  "objectiveId": "release-4",
  "prompt": "Con le API degli ordini vecchia e nuova in esecuzione contemporaneamente, devi modificare la colonna che memorizza le destinazioni di consegna. Seleziona due azioni che il personale operativo deve eseguire per una migrazione e un ripristino sicuri.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Eliminare la colonna precedente mentre la versione precedente è ancora in esecuzione",
      "explanation": "Se la versione precedente usa questa colonna, l’elaborazione avrà esito negativo."
    },
    {
      "id": "B",
      "text": "Non registrare le modifiche al database",
      "explanation": "È necessaria una cronologia delle modifiche per analizzare gli incidenti e decidere come ripristinare il sistema."
    },
    {
      "id": "C",
      "text": "Aggiungere la nuova colonna e testare in anticipo le operazioni di lettura e scrittura delle versioni vecchia e nuova",
      "explanation": "In questo modo si verifica che la versione precedente e quella aggiornata possano usare lo stesso database."
    },
    {
      "id": "D",
      "text": "Ripristinare da un backup in un ambiente separato e provare a verificare i dati degli ordini",
      "explanation": "In questo modo si verificano i dati e le procedure necessari dopo il ripristino."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "AWS Prescriptive Guidance: modifiche allo schema del database",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Creare una struttura dati utilizzabile dalle applicazioni vecchia e nuova",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "In questo modo si verifica che la versione precedente e quella aggiornata possano usare lo stesso database. In questo modo si verificano i dati e le procedure necessari dopo il ripristino.",
    "concept": "Aggiungere e migrare prima, quindi rimuovere la struttura precedente quando la versione precedente non è più necessaria."
  }
}
```
