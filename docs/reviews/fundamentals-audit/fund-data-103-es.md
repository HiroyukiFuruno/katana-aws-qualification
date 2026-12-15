## fund-data-103
- locale: es
- revision: 3
- correct: A,C
- asset SHA: 8f3b7a759cc71120d7bc797d2af7cb49455615d58da674d3cb7e405ac1e56de2
- question SHA: 2c32e992fb06759addab54771ce0bf785d008ffc8cf08091a09dc9b48578bda4
- source URLs: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html|https://docs.aws.amazon.com/IAM/latest/UserGuide/data-protection.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS URL: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- display sources: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
- AWS reachability: original URL resolves via PR304 global/locale alias; supplemental URLs HTTP 200; redirect:error verified
- display resolver: original URL is retained; ja resolver displays https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html, while non-ja resolver displays https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html; supplemental IAM/S3 sources are recorded separately.
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。元source provenanceを保持し、ja表示先・非jaの英語encryption-best-practices表示先・IAM/S3補助URLの実表示先を区別して確認。直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: browser/API/S3の経路を変えても各TLS区間とSSE-KMS/key指定を別々に確認する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Comprobar TLS entre navegador y API y entre API y S3.",
      "explanation": "Comprueba ambos tramos de la transmisión."
    },
    {
      "id": "B",
      "text": "Suponer que usar TLS porque la API escribió correctamente en S3.",
      "explanation": "El éxito de escritura no muestra el método de cifrado."
    },
    {
      "id": "C",
      "text": "Comprobar que el objeto usa SSE-KMS y la clave KMS indicada.",
      "explanation": "Hay que comprobar el método y la clave aplicados al objeto."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-103",
  "objectiveId": "encryption",
  "prompt": "El equipo de seguridad comprueba la protección de una dirección enviada del navegador a la API y de la API a S3. Se exige cifrado en tránsito y una clave KMS indicada al guardar en S3. Elija dos comprobaciones.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "Protección de datos de AWS",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "Organización de los límites de protección",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
