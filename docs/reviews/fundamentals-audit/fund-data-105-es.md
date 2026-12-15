## fund-data-105
- locale: es
- revision: 4
- correct: A
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: 7d56520b3cc096d96c09b3f5f1d8a2259ffc3b3a4ec75469d49b928621b98545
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Como la política IAM lo permite, el rol puede descifrar con la clave en la configuración actual.",
      "explanation": "La política de clave no habilita IAM y no hay permiso directo ni concesión; IAM por sí solo no basta."
    },
    {
      "id": "B",
      "text": "Si se administrará el permiso mediante IAM, la política de clave debe habilitar el permiso de las políticas IAM de la cuenta.",
      "explanation": "Solo entonces la política IAM del rol puede conceder efectivamente el uso de la clave."
    },
    {
      "id": "C",
      "text": "Si la política de clave habilita IAM, el rol tiene kms:Decrypt y no hay denegación explícita, no hace falta una concesión.",
      "explanation": "El camino basado en IAM puede funcionar sin añadir una concesión."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-105",
  "objectiveId": "kms",
  "prompt": "Una política IAM del rol de ejecución permite kms:Decrypt para una clave KMS administrada por el cliente de la misma cuenta. La política de clave no habilita permisos mediante IAM, no permite directamente al rol y no hay una concesión. ¿Qué afirmación es incorrecta?",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Políticas de claves de AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "Autorización de KMS",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
