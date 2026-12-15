## fund-data-104
- locale: fr
- revision: 3
- correct: B,C
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: 2ee7a86426d252906ce0c3bbd6c973b6a1b1f5664c33c8eb85cacf632438eafe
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
- condition-change: 条件変更: roleを別主体へ変えてもS3 read、KMS decrypt、trust policyを分離して確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Vérifier que le rôle peut lire l'objet et déchiffrer avec la clé KMS.",
      "explanation": "L'obtention et le déchiffrement sont deux opérations distinctes."
    },
    {
      "id": "B",
      "text": "Si la clé est trouvée par son nom, conclure que le déchiffrement est autorisé sans vérifier le droit.",
      "explanation": "Identifier la clé ne prouve pas que le rôle possède kms:Decrypt."
    },
    {
      "id": "C",
      "text": "Vérifier seulement la trust policy et considérer la lecture S3 autorisée si le rôle peut être assumé.",
      "explanation": "La trust policy contrôle l'assomption ; les droits S3 et KMS doivent être vérifiés séparément."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-104",
  "objectiveId": "kms",
  "prompt": "L'API reçoit AccessDenied en lisant avec son rôle d'exécution un objet S3 chiffré par SSE-KMS. L'API a déjà assumé le rôle. Quelles deux affirmations sont incorrectes pour l'enquête ou la correction ?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Politiques de clés AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "Autorisations d’utilisation de KMS",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
