## fund-iam-111
- locale: it
- revision: 4
- correct: A,E
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 30ebc8452153e43f2f2d029e02792d2088015273f6931cc36db700b7a588dfec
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
- condition-change: 条件変更: 入出力を画像へ変えても、bucket/prefix・必要操作・temporary roleへ限定し個人keyを共有しない。
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Consentire sempre l’eliminazione in tutti i bucket.",
      "explanation": "Le destinazioni e le azioni devono essere limitate a ciò che è necessario."
    },
    {
      "id": "B",
      "text": "Identificare i bucket S3 e i prefissi utilizzati per l’input e l’output.",
      "explanation": "In questo modo si limitano le risorse di destinazione."
    },
    {
      "id": "C",
      "text": "Concedere al ruolo del processo solo le operazioni necessarie.",
      "explanation": "Questo segue il principio del privilegio minimo."
    },
    {
      "id": "D",
      "text": "Valutare un ruolo che possa usare credenziali temporanee.",
      "explanation": "In questo modo si evita di distribuire chiavi a lungo termine."
    },
    {
      "id": "E",
      "text": "Copiare la chiave di accesso personale dello sviluppatore nella configurazione del processo.",
      "explanation": "La condivisione di chiavi personali compromette il tracciamento e la revoca."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-iam-111",
  "objectiveId": "least-privilege",
  "prompt": "Uno sviluppatore consente a un processo di importazione CSV di leggere i CSV nel bucket S3 di input e di scrivere i risultati nel bucket di output, e nient’altro. Seleziona due modalità errate di concessione delle autorizzazioni.",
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
