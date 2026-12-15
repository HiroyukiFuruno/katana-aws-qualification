## fundamentals.data-protection.checkpoint.kms.v1
- locale: es
- revision: 3
- correct: C
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: d35a8f85377a23922054791b5b548813e92fde114615a9c7d3330b3c801c7af0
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.kms.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Verificar por separado la clave de KMS y los permisos de acceso",
  "prompt": "Un operador investiga por qué el rol de ejecución de una aplicación de facturas no puede leer un objeto de Amazon S3 cifrado con SSE-KMS en la misma cuenta de AWS. ¿Qué debe comprobar para distinguir entre falta de permiso de lectura de S3 y de descifrado de AWS KMS?",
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
      "text": "Comprobar la ARN de la clave KMS y suponer que conocerla permite descifrar.",
      "explanation": "La ARN identifica la clave, pero no concede permiso de descifrado."
    },
    {
      "id": "B",
      "text": "Si el rol puede leer el bucket de S3, suponer que también puede descifrar con KMS.",
      "explanation": "Los permisos de lectura de S3 y de descifrado de KMS son distintos."
    },
    {
      "id": "C",
      "text": "Comprobar por separado si el rol puede ejecutar s3:GetObject en el objeto y kms:Decrypt con la clave indicada.",
      "explanation": "Hay que comprobar la ruta de autorización usada en KMS, como política de clave, delegación IAM o concesión."
    },
    {
      "id": "D",
      "text": "Si KMS permite descifrar, no comprobar el permiso de lectura del objeto.",
      "explanation": "Sin permiso de S3 no se puede obtener el objeto."
    }
  ],
  "source": {
    "label": "Políticas de claves de AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "learning": {
    "reason": "Esto permite verificar los límites de autorización de los datos y de la clave.",
    "concept": "Permisos de KMS"
  }
}
```
