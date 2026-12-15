## fund-iam-110
- locale: it
- revision: 4
- correct: B,D
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 6abdba9e45a4222e1a070b49a4dec4da2ed263140700957d04eab2e9df9e30c9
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
- condition-change: 条件変更: CSVの頻度やprefixを変えても、必要action/resourceへの最小権限と共有長期key回避は維持する。
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Specificare le azioni necessarie e le risorse di input e output.",
      "explanation": "In questo modo i requisiti vengono tradotti in autorizzazioni."
    },
    {
      "id": "B",
      "text": "Concedere autorizzazioni di amministratore per tutte le risorse per verificare il funzionamento.",
      "explanation": "Vengono concesse più autorizzazioni del necessario."
    },
    {
      "id": "C",
      "text": "Assegnare al principal del processo solo i ruoli necessari.",
      "explanation": "In questo modo le autorizzazioni vengono separate per principal."
    },
    {
      "id": "D",
      "text": "Condividere un’unica chiave di accesso a lungo termine con tutti gli utenti e tutte le applicazioni.",
      "explanation": "Non è possibile tracciare il principal né revocare la chiave."
    },
    {
      "id": "E",
      "text": "Rivedere le autorizzazioni in base all’utilizzo effettivo.",
      "explanation": "È possibile ridurre le autorizzazioni non utilizzate."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-iam-110",
  "objectiveId": "least-privilege",
  "prompt": "Un amministratore operativo configura un processo di importazione CSV eseguito ogni giorno in modo che possa leggere i file dalla posizione di input e scrivere solo i risultati dell’elaborazione. Seleziona due opzioni errate come progettazione conforme al principio del privilegio minimo.",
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
