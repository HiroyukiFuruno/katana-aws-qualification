## fund-iam-112
- locale: it
- revision: 4
- correct: C,D
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 27137b75bbac8b7f7db176f811f1a62b3c8ec454d0d28a7e5a33b3721f86dbe1
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 業務を変えても保存主体と監査参照主体を分離し、主体/action/resource別に権限を限定する。
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Identificare le azioni eseguite dal processo e le risorse di destinazione.",
      "explanation": "Questo fornisce la base per le autorizzazioni necessarie."
    },
    {
      "id": "B",
      "text": "Separare i ruoli in base al principal di esecuzione.",
      "explanation": "In questo modo i principal vengono separati e possono essere tracciati."
    },
    {
      "id": "C",
      "text": "Consentire tutte le operazioni per evitare di analizzare i guasti.",
      "explanation": "Le autorizzazioni eccessive ampliano l’ambito dell’impatto."
    },
    {
      "id": "D",
      "text": "Inserire nella configurazione condivisa una chiave a lungo termine senza scadenza.",
      "explanation": "Questo crea problemi in caso di divulgazione, sia per l’impatto sia per la gestione della revoca."
    },
    {
      "id": "E",
      "text": "Verificare l’accesso effettivo, inclusi Deny e le condizioni.",
      "explanation": "Questo conferma le autorizzazioni effettive."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-iam-112",
  "objectiveId": "least-privilege",
  "prompt": "Uno sviluppatore che aggiunge l’elaborazione degli acquisti esegue separatamente un processo che salva le informazioni dell’ordine e un processo di audit che consulta il contenuto dell’ordine. Quando progetta le autorizzazioni per entrambi, seleziona due criteri errati.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Best practice IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "Privilegio minimo e credenziali a breve termine",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
