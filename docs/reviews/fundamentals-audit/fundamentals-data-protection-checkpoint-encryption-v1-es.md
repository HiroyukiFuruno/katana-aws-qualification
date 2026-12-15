## fundamentals.data-protection.checkpoint.encryption.v1
- locale: es
- revision: 3
- correct: A
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: f47834ae7e058510810e991efabc0107693ba7b872d91bb524fd42e20d3b2288
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: TLS区間やS3 bucketを変えても転送中と保存時暗号化、指定keyを別々に確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.encryption.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Proteger por separado los datos en tránsito y en reposo",
  "prompt": "Un desarrollador guarda en Amazon S3, desde la API de pedidos, una factura enviada por el navegador del usuario. La organización exige HTTPS entre navegador y API y entre API y S3, y SSE-KMS con una clave KMS indicada para los objetos de S3. Elija un método para comprobar ambos requisitos.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "encryption",
  "sectionId": "encryption",
  "application": "integrate",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Comprobar que ambos tramos usan HTTPS y que el objeto de S3 usa SSE-KMS y la clave KMS indicada.",
      "explanation": "Se comprueban por separado el cifrado de ambos tramos y el método y la clave del objeto almacenado."
    },
    {
      "id": "B",
      "text": "Comprobar HTTPS entre navegador y API y la clave indicada en el objeto de S3.",
      "explanation": "No comprueba HTTPS entre API y S3."
    },
    {
      "id": "C",
      "text": "Comprobar HTTPS en ambos tramos y considerar suficiente el cifrado predeterminado de S3.",
      "explanation": "SSE-S3 no demuestra que se haya usado la clave KMS indicada."
    },
    {
      "id": "D",
      "text": "Comprobar HTTPS y SSE-KMS, pero no investigar la clave utilizada.",
      "explanation": "También hay que confirmar que se usó la clave indicada."
    }
  ],
  "source": {
    "label": "Cifrado predeterminado de Amazon S3",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html"
  },
  "learning": {
    "reason": "La comunicación y el almacenamiento son límites independientes.",
    "concept": "Datos en tránsito y en reposo"
  }
}
```
