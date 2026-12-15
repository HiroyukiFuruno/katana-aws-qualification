## fund-release-010
- locale: it
- revision: 2
- correct: A
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: 55a34fb98f2724c51941a498f5faa5527e74a75a25708aa6ad3eb094b1a614f2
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
      "text": "Aggiungi la nuova colonna e mantieni disponibile quella precedente durante il periodo di migrazione.",
      "explanation": "È possibile gestire i dati anche mentre le applicazioni precedente e aggiornata sono in esecuzione contemporaneamente."
    },
    {
      "id": "B",
      "text": "Elimina prima la colonna precedente e poi distribuisci la versione aggiornata.",
      "explanation": "Durante la migrazione, la versione precedente non può usare la colonna precedente, causando il fallimento dell’elaborazione."
    },
    {
      "id": "C",
      "text": "Elimina la colonna precedente senza confermare il completamento della migrazione dei dati.",
      "explanation": "Se durante la migrazione vengono omessi dei dati, i valori potrebbero andare persi."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-010",
  "objectiveId": "release-4",
  "prompt": "La persona responsabile dell’API dei membri rinomina una colonna nei dati dei membri mentre esegue in parallelo la versione precedente e quella aggiornata. Seleziona una procedura sicura.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guida prescrittiva di AWS: modifiche allo schema del database",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "Mantenere colonne utilizzabili dalle versioni precedente e aggiornata",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
