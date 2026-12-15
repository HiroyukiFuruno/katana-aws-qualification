## fund-data-106
- locale: fr
- revision: 3
- correct: A,C
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: 9a4b731e76d1d69404de847c65dd9cbe6e52794ca31170d6a71a442d5c27d05c
- source URLs: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display sources: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html=>https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret ARN/key ARNを変えてもGetSecretValueとkms:Decryptを対象resource限定する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Autoriser kms:Decrypt dans la policy IAM du rôle pour l'ARN de la clé KMS cible.",
      "explanation": "En plus de lire le secret, le rôle doit pouvoir déchiffrer avec la clé."
    },
    {
      "id": "B",
      "text": "Autoriser kms:* pour toutes les clés KMS du compte.",
      "explanation": "Cela dépasse le besoin de déchiffrer avec une seule clé."
    },
    {
      "id": "C",
      "text": "Vérifier que la key policy active l'usage de la clé par les policies IAM du compte.",
      "explanation": "La policy IAM du rôle peut alors autoriser le déchiffrement."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-106",
  "objectiveId": "kms",
  "prompt": "Une application doit obtenir des identifiants de base de données dans AWS Secrets Manager. Le secret utilise une clé KMS gérée par le client du même compte. L'accès au secret est limité à son ARN. Choisissez deux mesures nécessaires pour le déchiffrement par IAM.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "correct",
  "source": {
    "label": "Accès et autorisations des clés AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html"
  },
  "title": "Principe du moindre privilège",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
