## fundamentals.data-protection.checkpoint.encryption.v1
- locale: it
- revision: 3
- correct: A
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 0f56781a7a8ab13f4ae7ae18704cc097684f2cd4b3674b3b2b676e66fad212fb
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.encryption.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Proteggere separatamente i dati in transito e a riposo",
  "prompt": "Uno sviluppatore salva in Amazon S3, dall'API degli ordini, una fattura inviata dal browser. L'organizzazione richiede HTTPS tra browser e API e tra API e S3, e SSE-KMS con una chiave KMS indicata per gli oggetti S3. Scegliere un metodo per verificare entrambi i requisiti.",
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
      "text": "Verificare HTTPS su entrambi i tratti e SSE-KMS con la chiave KMS indicata sull'oggetto S3.",
      "explanation": "Si verificano separatamente cifratura dei tratti e metodo e chiave dell'oggetto."
    },
    {
      "id": "B",
      "text": "Verificare HTTPS tra browser e API e la chiave indicata sull'oggetto S3.",
      "explanation": "Non verifica HTTPS tra API e S3."
    },
    {
      "id": "C",
      "text": "Verificare HTTPS su entrambi i tratti e considerare sufficiente la cifratura predefinita S3.",
      "explanation": "SSE-S3 non dimostra l'uso della chiave KMS indicata."
    },
    {
      "id": "D",
      "text": "Verificare HTTPS e SSE-KMS ma non la chiave usata.",
      "explanation": "Occorre confermare anche la chiave indicata."
    }
  ],
  "source": {
    "label": "Crittografia predefinita di Amazon S3",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html"
  },
  "learning": {
    "reason": "Comunicazione e archiviazione sono confini distinti.",
    "concept": "Dati in transito e a riposo"
  }
}
```
