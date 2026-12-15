## fundamentals.identity-access.checkpoint.least-privilege.v1
- locale: it
- revision: 2
- correct: D,A
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: 55de4a90684134642a3ff6243b34a14bedde7951f3d5e239dda19ae06bb0e57a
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力prefixやactionを変えてもexecution roleと必要範囲だけを許可し全AWS adminにはしない.
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.least-privilege.v1",
  "sectionId": "least-privilege",
  "objectiveId": "least-privilege",
  "prompt": "Uno sviluppatore sta limitando le autorizzazioni di una funzione Lambda che legge immagini da un prefisso di input in S3 e scrive i risultati elaborati in un prefisso di output. Scegliere due criteri appropriati.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "D",
      "text": "Consentire solo i prefissi e le azioni necessari",
      "explanation": "Limitare le risorse di destinazione e le operazioni all'ambito necessario."
    },
    {
      "id": "A",
      "text": "Usare credenziali temporanee del ruolo di esecuzione",
      "explanation": "Questo evita di distribuire chiavi a lungo termine."
    },
    {
      "id": "B",
      "text": "Concedere autorizzazioni amministrative per tutti i servizi AWS",
      "explanation": "Si tratta di autorizzazioni eccessive che superano i requisiti."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Best practice IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Privilegio minimo e credenziali a breve durata",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
