## fund-iam-104
- locale: fr
- revision: 4
- correct: B
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: 18a23970639aa22d38f395de84a58ab3ae060207d0baf42f959f7b0aef4a2dee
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Il s’agit d’une identité IAM qui accorde des autorisations à l’entité principale qui l’assume.",
      "explanation": "Les politiques d’autorisation sont associées aux rôles."
    },
    {
      "id": "B",
      "text": "Il possède toujours un mot de passe et une clé d’accès à long terme.",
      "explanation": "L’assomption d’un rôle utilise généralement des informations d’identification temporaires STS."
    },
    {
      "id": "C",
      "text": "Des services AWS tels qu’EC2 peuvent assumer le rôle.",
      "explanation": "Vous pouvez configurer un rôle qui fait confiance à un service."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-104",
  "objectiveId": "principal-role",
  "prompt": "Sélectionnez une affirmation incorrecte concernant les rôles IAM.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Rôles AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "title": "Entité principale et conditions d’assomption d’un rôle",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
