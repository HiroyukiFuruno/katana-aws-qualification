## fundamentals.data-protection.checkpoint.recovery.v1
- locale: it
- revision: 2
- correct: B
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 19dbd25a658cdaeedffd42469ce553711714247736cef1f563013c7844360053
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup対象を変えても分離先restore、時間、整合性、接続を記録する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.recovery.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Verificare separatamente il successo del backup e la ripristinabilità",
  "prompt": "Un amministratore di database ha confermato che la creazione del backup è riuscita. Non è ancora stato verificato se l’elaborazione degli ordini possa riprendere entro l’obiettivo del tempo di ripristino (RTO). Scegli una verifica da eseguire successivamente.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "recovery",
  "sectionId": "recovery",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Usare la notifica di successo come traccia di audit e terminare.",
      "explanation": "Questo non dimostra la ripristinabilità."
    },
    {
      "id": "B",
      "text": "Ripristinare in una destinazione isolata e registrare il tempo richiesto, l’integrità e la connettività dell’applicazione.",
      "explanation": "Ciò consente di confrontare l’obiettivo con il risultato misurato."
    },
    {
      "id": "C",
      "text": "Eliminare i dati di produzione e provare a eseguire un ripristino.",
      "explanation": "Non è un test sicuro."
    },
    {
      "id": "D",
      "text": "Modificare l’RTO per adeguarlo al risultato misurato.",
      "explanation": "È necessario effettuare prima la misurazione."
    }
  ],
  "source": {
    "label": "Test di ripristino di AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "learning": {
    "reason": "Ciò consente di confrontare l’obiettivo con il risultato misurato.",
    "concept": "Verifica del ripristino"
  }
}
```
