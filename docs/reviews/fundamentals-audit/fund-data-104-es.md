## fund-data-104
- locale: es
- revision: 3
- correct: B,C
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: 0538951755d101e9abe3a43847914356724f7dce3ebea8563e804d10069ac290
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Comprobar que el rol puede leer el objeto y descifrar con la clave KMS.",
      "explanation": "Obtener el objeto y descifrarlo son operaciones separadas."
    },
    {
      "id": "B",
      "text": "Si se encuentra la clave por nombre, suponer que el descifrado está permitido y no comprobar el permiso.",
      "explanation": "Identificar la clave no demuestra que el rol tenga kms:Decrypt."
    },
    {
      "id": "C",
      "text": "Comprobar solo la política de confianza y, si el rol se puede asumir, considerar permitido el acceso de lectura de S3.",
      "explanation": "La política de confianza controla quién asume el rol; los permisos de S3 y KMS se comprueban aparte."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-104",
  "objectiveId": "kms",
  "prompt": "La API recibe AccessDenied al leer, con su rol de ejecución, un objeto S3 cifrado con SSE-KMS. La API ya asumió el rol. ¿Qué dos afirmaciones son incorrectas para investigar o resolverlo?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Políticas de claves de AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "Permisos de uso de KMS",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
