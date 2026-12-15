## fund-iam-105
- locale: it
- revision: 4
- correct: C
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: fd51f524a613fe753c5710c4febea1d94013dc4827d9a668ea201ac8501b11a0
- source URLs: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display sources: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 必要API/resourceを変えてもexecution roleと最小権限を使い、長期access keyをsourceへ埋め込まない。
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Associa a EC2 un ruolo che disponga solo delle operazioni S3 necessarie.",
      "explanation": "In questo modo concedi all’entità principale di esecuzione le autorizzazioni minime necessarie."
    },
    {
      "id": "B",
      "text": "L’applicazione ottiene e utilizza credenziali temporanee dal ruolo.",
      "explanation": "Ciò consente di eseguire operazioni AWS senza distribuire chiavi a lungo termine."
    },
    {
      "id": "C",
      "text": "Scrivi una chiave di accesso a lungo termine direttamente nel codice sorgente.",
      "explanation": "È necessario evitare questa pratica a causa dei rischi di divulgazione e di gestione della revoca delle credenziali."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-iam-105",
  "objectiveId": "principal-role",
  "prompt": "Un’applicazione su EC2 scrive i risultati in un prefisso specifico di un bucket S3. Seleziona un modo errato di concedere le autorizzazioni.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Ruoli IAM per EC2",
    "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html"
  },
  "title": "Entità principali e condizioni per l’assunzione dei ruoli",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
