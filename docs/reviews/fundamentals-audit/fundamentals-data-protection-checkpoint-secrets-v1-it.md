## fundamentals.data-protection.checkpoint.secrets.v1
- locale: it
- revision: 2
- correct: D
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 957102a65afc2ddee5b414594399b19297f9d843baf2512d743905b6606b8ddd
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもSecrets Managerへ移し取得主体を限定し、ログから値を除く。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.secrets.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Separare l’archiviazione, il recupero e la visualizzazione dei segreti",
  "prompt": "Un amministratore operativo ha trovato nel codice sorgente e nei log degli errori un token per un’API esterna usata da un’applicazione per gli ordini. Scegli un’azione per migliorare la gestione dei segreti.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "secrets",
  "sectionId": "secrets",
  "application": "apply",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Rendere pubblici i log per consentire a tutti di monitorarli",
      "explanation": "Questo amplia la portata della fuga di dati."
    },
    {
      "id": "B",
      "text": "Spostarlo in un altro file sorgente",
      "explanation": "Il problema del testo in chiaro rimane."
    },
    {
      "id": "C",
      "text": "Impostare il ruolo di esecuzione come ruolo amministratore",
      "explanation": "Questo non risolve i problemi di archiviazione e visualizzazione."
    },
    {
      "id": "D",
      "text": "Spostarlo in Secrets Manager, limitare le entità principali autorizzate a recuperarlo e rimuovere il valore dai log",
      "explanation": "Questo separa l’archiviazione, il recupero e la visualizzazione."
    }
  ],
  "source": {
    "label": "Guida per l’utente di AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "learning": {
    "reason": "Questo separa l’archiviazione, il recupero e la visualizzazione.",
    "concept": "Segreti"
  }
}
```
