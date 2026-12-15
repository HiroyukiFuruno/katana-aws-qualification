## fund-iam-106
- locale: it
- revision: 4
- correct: A
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 5f2c2269dc3ec5d3110a0cc5e80fdacd727bb987a084c2769771a4fed2c4aa47
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: Principalを人からrole/application/AWS serviceへ変えても、principalはアクセス主体を表す。
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Un’entità principale esiste solo per le persone e non per le applicazioni eseguite su EC2.",
      "explanation": "Anche un’applicazione è un’entità principale che invia richieste utilizzando le credenziali del ruolo."
    },
    {
      "id": "B",
      "text": "Identifica l’entità principale che esegue l’operazione prima di concedere le autorizzazioni.",
      "explanation": "Progetta l’autorizzazione senza lasciare ambiguo il soggetto."
    },
    {
      "id": "C",
      "text": "Non condividere la stessa chiave a lungo termine tra persone e applicazioni.",
      "explanation": "È necessario separare e monitorare le entità principali."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-106",
  "objectiveId": "principal-role",
  "prompt": "Seleziona un’affermazione errata sui soggetti che eseguono operazioni nella console e sul soggetto di un’applicazione in esecuzione su EC2.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Entità principali di AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"
  },
  "title": "Entità principali e condizioni per l’assunzione dei ruoli",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
