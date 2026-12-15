## fundamentals.identity-access.checkpoint.principal-role.v1
- locale: it
- revision: 2
- correct: D
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: ae60a069b0a4ea5eaf42d18636779b5d2a95443fa3c670b00a41b1ac1df3a72d
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: batch時間を変えてもtrusted role assumeとtemporary credentials、必要S3操作限定を維持する。
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.principal-role.v1",
  "sectionId": "principal-role",
  "objectiveId": "principal-role",
  "prompt": "Un responsabile operativo concede a un processo batch eseguito su AWS l’autorizzazione a scrivere in S3 solo durante le 3 ore in cui è in esecuzione. Seleziona un metodo di concessione delle autorizzazioni che soddisfi questo requisito.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "Il principal del batch assume un ruolo attendibile ed esegue solo le operazioni S3 necessarie utilizzando credenziali temporanee.",
      "explanation": "Le condizioni di attendibilità, le autorizzazioni e la durata possono essere separate."
    },
    {
      "id": "A",
      "text": "Distribuire chiavi di amministratore permanenti a tutti gli sviluppatori.",
      "explanation": "Sono credenziali condivise eccessive e a lungo termine."
    },
    {
      "id": "B",
      "text": "Rendere S3 scrivibile anonimamente.",
      "explanation": "Non è possibile limitare il principal e la destinazione."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "Ruoli IAM AWS",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Condizioni del principal e di assunzione del ruolo",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
