## fund-iam-101
- locale: fr
- revision: 4
- correct: A
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: c9e50ea6cf98ebe26242087002dd71865555d09409f2c127aeaa0757b5ad8245
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 認証主体がrole/applicationでも「誰か」の確認は必要。操作許可や暗号化だけでは認証の代替にならない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Vérifier l’identité du principal qui demande l’accès.",
      "explanation": "L’authentification vérifie le principal."
    },
    {
      "id": "B",
      "text": "Autoriser des opérations sur des objets S3.",
      "explanation": "L’autorisation d’une opération est une décision d’autorisation."
    },
    {
      "id": "C",
      "text": "Chiffrer les données au repos.",
      "explanation": "Le chiffrement est un moyen de protéger les données."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-101",
  "objectiveId": "authn-authz",
  "prompt": "Choisissez une explication correcte de l’authentification pour un principal qui demande une opération S3.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guide de l’utilisateur AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html"
  },
  "title": "L’authentification et l’autorisation sont deux questions distinctes",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
