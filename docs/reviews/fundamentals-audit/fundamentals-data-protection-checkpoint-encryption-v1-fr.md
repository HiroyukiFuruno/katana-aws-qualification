## fundamentals.data-protection.checkpoint.encryption.v1
- locale: fr
- revision: 3
- correct: A
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: 3e9d8eb648ee3b7941064a848670c818feadc58e93b22daf67cea9ce5578bca6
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.encryption.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Protéger séparément les données en transit et au repos",
  "prompt": "Un développeur enregistre dans Amazon S3, depuis l'API de commandes, une facture envoyée par le navigateur. L'organisation exige HTTPS entre navigateur et API et entre API et S3, ainsi que SSE-KMS avec une clé KMS indiquée pour les objets S3. Choisissez une méthode pour vérifier les deux exigences.",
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
      "text": "Vérifier que les deux segments utilisent HTTPS et que l'objet S3 utilise SSE-KMS et la clé KMS indiquée.",
      "explanation": "Le chiffrement des deux segments et le mode et la clé de l'objet sont vérifiés séparément."
    },
    {
      "id": "B",
      "text": "Vérifier HTTPS entre navigateur et API et la clé indiquée sur l'objet S3.",
      "explanation": "HTTPS entre API et S3 n'est pas vérifié."
    },
    {
      "id": "C",
      "text": "Vérifier HTTPS sur les deux segments et considérer le chiffrement S3 par défaut suffisant.",
      "explanation": "SSE-S3 ne prouve pas l'utilisation de la clé KMS indiquée."
    },
    {
      "id": "D",
      "text": "Vérifier HTTPS et SSE-KMS mais ne pas rechercher la clé utilisée.",
      "explanation": "Il faut aussi confirmer l'utilisation de la clé indiquée."
    }
  ],
  "source": {
    "label": "Chiffrement par défaut d’Amazon S3",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html"
  },
  "learning": {
    "reason": "Les communications et le stockage constituent des frontières distinctes.",
    "concept": "Données en transit et au repos"
  }
}
```
