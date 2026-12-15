## fundamentals.data-protection.checkpoint.kms.v1
- locale: fr
- revision: 3
- correct: C
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: 7ad9feb749ee37a7ea865d32aa6050f932fd65ba01bef93d17a2961950e1601a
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: principalやobjectを変えてもs3:GetObject、kms:Decrypt、key policy/IAM/grantを分離する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.kms.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Vérifier séparément la clé KMS et les autorisations d’accès",
  "prompt": "Un opérateur cherche pourquoi le rôle d'exécution d'une application de facturation ne peut pas lire un objet Amazon S3 chiffré par SSE-KMS dans le même compte AWS. Que faut-il vérifier pour distinguer le manque de lecture S3 du manque de déchiffrement KMS ?",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "kms",
  "sectionId": "kms",
  "application": "apply",
  "correct": [
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Vérifier l'ARN de la clé KMS et conclure que la connaître autorise le déchiffrement.",
      "explanation": "L'ARN identifie la clé mais n'accorde pas le droit de déchiffrer."
    },
    {
      "id": "B",
      "text": "Si le rôle peut lire le bucket S3, conclure qu'il peut aussi déchiffrer avec KMS.",
      "explanation": "Les autorisations de lecture S3 et de déchiffrement KMS sont distinctes."
    },
    {
      "id": "C",
      "text": "Vérifier séparément si le rôle peut exécuter s3:GetObject sur l'objet et kms:Decrypt avec la clé cible.",
      "explanation": "Vérifier le chemin d'autorisation KMS utilisé : policy de clé, délégation IAM ou grant."
    },
    {
      "id": "D",
      "text": "Si KMS autorise le déchiffrement, ne pas vérifier la lecture de l'objet.",
      "explanation": "Sans accès S3, l'objet ne peut pas être obtenu."
    }
  ],
  "source": {
    "label": "Politiques de clés AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "learning": {
    "reason": "Cela permet de vérifier les frontières d’autorisation des données et de la clé.",
    "concept": "Autorisations KMS"
  }
}
```
