## fund-data-105
- locale: fr
- revision: 4
- correct: A
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: d5ce6b716bd59cb15b085fae4a2605dfc53878cd1ebfed0ffe936326caad81ab
- source URLs: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- AWS URL: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- display URL: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- display sources: https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html=>https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: IAM allowを追加してもkey policyが委任しなければDecrypt不可というKMS評価境界は維持する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "La policy IAM l'autorisant, le rôle peut déchiffrer avec la clé dans la configuration actuelle.",
      "explanation": "La key policy n'active pas IAM et il n'existe ni autorisation directe ni grant ; IAM seul ne suffit pas."
    },
    {
      "id": "B",
      "text": "Pour gérer l'autorisation par IAM, la key policy doit activer les autorisations des policies IAM du compte.",
      "explanation": "Alors seulement la policy IAM du rôle peut accorder l'usage de la clé."
    },
    {
      "id": "C",
      "text": "Si IAM est activé par la key policy, que le rôle a kms:Decrypt et qu'aucun refus explicite n'existe, un grant n'est pas nécessaire.",
      "explanation": "Le chemin fondé sur IAM peut fonctionner sans grant supplémentaire."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-105",
  "objectiveId": "kms",
  "prompt": "Une policy IAM du rôle d'exécution autorise kms:Decrypt pour une clé KMS gérée par le client dans le même compte. La key policy n'active pas les autorisations IAM, n'autorise pas directement le rôle et aucun grant n'existe. Quelle affirmation est incorrecte ?",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Politiques de clés AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "Autorisation KMS",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
