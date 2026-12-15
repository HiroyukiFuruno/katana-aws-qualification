## fund-data-106
- locale: es
- revision: 3
- correct: A,C
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: 06c64a5f5aed257e6c2c352abae48402f5af27ad2859050e9d0c53aa867d30c2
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Permitir kms:Decrypt en la política IAM del rol para la ARN de la clave KMS indicada.",
      "explanation": "Además de obtener el secreto, el rol debe poder descifrar con la clave."
    },
    {
      "id": "B",
      "text": "Permitir kms:* para todas las claves KMS de la cuenta.",
      "explanation": "Excede la necesidad de descifrar con una sola clave."
    },
    {
      "id": "C",
      "text": "Comprobar que la política de clave habilita el uso de la clave mediante políticas IAM de la cuenta.",
      "explanation": "Así la política IAM del rol puede conceder el descifrado."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-106",
  "objectiveId": "kms",
  "prompt": "Una aplicación debe obtener credenciales de base de datos de AWS Secrets Manager. El secreto usa una clave KMS administrada por el cliente de la misma cuenta. El acceso al secreto se limita a su ARN. Elija dos medidas necesarias al conceder descifrado mediante IAM.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "correct",
  "source": {
    "label": "Acceso y permisos de claves de AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html"
  },
  "title": "Mínimo privilegio",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
