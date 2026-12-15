## fund-iam-104
- locale: it
- revision: 4
- correct: B
- asset SHA: eb001cb2c69a4bd56016de1592ad963313ea4b4d9c16b50815b5037b029a968d
- question SHA: b05a69bb334e04ff2ea4a2544beaee0aaa6bfa7ab44cddca616218b82e8734f6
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 主体をEC2/Lambda/人へ変えても、role assume後のtemporary credentialsという境界は同じ。
- locale reading judgement: it は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "È un'identità IAM che concede autorizzazioni all'entità principale che la assume.",
      "explanation": "Le policy delle autorizzazioni vengono associate ai ruoli."
    },
    {
      "id": "B",
      "text": "Dispone sempre di una password a lungo termine e di una chiave di accesso a lungo termine.",
      "explanation": "L'assunzione di un ruolo utilizza normalmente credenziali temporanee STS."
    },
    {
      "id": "C",
      "text": "I servizi AWS, come EC2, possono assumere il ruolo.",
      "explanation": "È possibile configurare un ruolo che considera attendibile un servizio."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-104",
  "objectiveId": "principal-role",
  "prompt": "Seleziona un'affermazione errata sui ruoli IAM.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Ruoli AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "title": "Entità principale e condizioni per l'assunzione del ruolo",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
