## fund-data-112
- locale: it
- revision: 2
- correct: B,C
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 5129543d9ea46c1faa6f90438967c9a850511dcb01385c08fa3245c55e54797f
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: rotation scheduleを変えても旧secretをログ出力せず、実行roleを過剰化しない。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Verificare che l’applicazione riesca a connettersi utilizzando il nuovo valore",
      "explanation": "In questo modo è possibile verificare il componente che utilizza il segreto dopo l’aggiornamento."
    },
    {
      "id": "B",
      "text": "Visualizzare il valore precedente in un log degli incidenti per confrontarlo",
      "explanation": "Anche il valore precedente è un segreto e non deve essere visualizzato."
    },
    {
      "id": "C",
      "text": "Modificare il ruolo di esecuzione in un ruolo di amministratore",
      "explanation": "Le autorizzazioni eccessive non sono necessarie."
    },
    {
      "id": "D",
      "text": "Verificare che il valore non compaia nei log né nelle risposte di errore",
      "explanation": "In questo modo si impediscono fughe attraverso i percorsi di visualizzazione."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-112",
  "objectiveId": "secrets",
  "prompt": "Il responsabile dell’applicazione per gli ordini verifica il comportamento dell’applicazione dopo aver ruotato le credenziali del database in AWS Secrets Manager. Seleziona due metodi di verifica errati.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "secrets",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Pianificazioni della rotazione di AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_schedule.html"
  },
  "title": "Rotazione dei segreti",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
