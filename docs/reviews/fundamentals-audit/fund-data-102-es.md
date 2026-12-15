## fund-data-102
- locale: es
- revision: 2
- correct: A
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: fcb6e2d20c83843172c2e51f7990dd83ad8f4116c073971d155cc89cff75980a
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: keyを別CMKへ変えてもSSE-KMS指定keyと実行roleのkms:Decryptを別確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Si confirma que se utiliza HTTPS, puede concluir que la factura se almacenó con la clave de KMS especificada.",
      "explanation": "HTTPS protege las comunicaciones. Debe comprobar por separado el método de cifrado y la clave del objeto almacenado en S3."
    },
    {
      "id": "B",
      "text": "Comprobar que el método de cifrado de la factura almacenada es SSE-KMS y que la clave es la especificada por la organización.",
      "explanation": "Esto permite comprobar si el objeto almacenado cumple los requisitos de protección de datos."
    },
    {
      "id": "C",
      "text": "Comprobar que el rol de ejecución que utiliza la aplicación para escribir tiene permiso para usar la clave de KMS de destino.",
      "explanation": "Además de los permisos que permiten escribir en S3, compruebe los permisos de uso de la clave necesarios para SSE-KMS."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-102",
  "objectiveId": "encryption",
  "prompt": "Un administrador web almacena en S3 las facturas recibidas mediante HTTPS. La organización exige que las facturas almacenadas utilicen una clave de KMS especificada. Seleccione el único juicio incorrecto al verificar este requisito.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon S3 SSE-KMS",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
  },
  "title": "Protección en reposo",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
