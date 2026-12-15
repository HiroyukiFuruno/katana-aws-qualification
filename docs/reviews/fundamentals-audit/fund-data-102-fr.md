## fund-data-102
- locale: fr
- revision: 2
- correct: A
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: 890e790610240574011fd726fd60c9408d5c8e9714d917c68a6c7e72daa59ded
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
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Si vous confirmez que HTTPS est utilisé, vous pouvez en déduire que la facture a été stockée avec la clé KMS spécifiée.",
      "explanation": "HTTPS protège les communications. Vous devez vérifier séparément la méthode de chiffrement et la clé de l’objet stocké dans S3."
    },
    {
      "id": "B",
      "text": "Vérifier que la méthode de chiffrement de la facture stockée est SSE-KMS et que la clé est celle spécifiée par l’organisation.",
      "explanation": "Cela permet de vérifier que l’objet stocké respecte les exigences de protection des données."
    },
    {
      "id": "C",
      "text": "Vérifier que le rôle d’exécution utilisé par l’application pour écrire dispose de l’autorisation d’utiliser la clé KMS cible.",
      "explanation": "En plus des autorisations permettant d’écrire dans S3, vérifiez les autorisations d’utilisation de clé requises par SSE-KMS."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-102",
  "objectiveId": "encryption",
  "prompt": "Un administrateur Web stocke dans S3 les factures reçues via HTTPS. L’organisation exige que les factures stockées utilisent une clé KMS spécifiée. Sélectionnez le seul jugement incorrect lors de la vérification de cette exigence.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon S3 SSE-KMS",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
  },
  "title": "Protection au repos",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
