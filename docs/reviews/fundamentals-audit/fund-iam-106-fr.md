## fund-iam-106
- locale: fr
- revision: 4
- correct: A
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: 8707a7e7288e85f5ea7e8ff17bf2d64c0298adcfeee181ee4eae5533b3da64ef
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Une entité principale existe uniquement pour les personnes, et non pour les applications exécutées sur EC2.",
      "explanation": "Une application est également une entité principale qui envoie des demandes avec les informations d’identification du rôle."
    },
    {
      "id": "B",
      "text": "Identifier l’entité principale qui effectuera l’opération avant d’accorder les autorisations.",
      "explanation": "Concevoir l’autorisation sans laisser l’entité principale ambiguë."
    },
    {
      "id": "C",
      "text": "Ne pas partager la même clé à long terme entre les personnes et les applications.",
      "explanation": "La séparation et le suivi des entités principales sont nécessaires."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-106",
  "objectiveId": "principal-role",
  "prompt": "Sélectionnez une affirmation incorrecte concernant les entités principales qui effectuent des opérations dans la console et celles d’une application sur EC2.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Entités principales IAM AWS",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_principal.html"
  },
  "title": "Conditions relatives aux entités principales et à l’assomption de rôle",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
