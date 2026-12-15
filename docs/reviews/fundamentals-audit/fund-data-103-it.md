## fund-data-103
- locale: it
- revision: 3
- correct: A,C
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 9e740fe9e6466f81fedec273e5d77cf5fbeda00b5238c5b420fd574c953fb56f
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Verificare TLS tra browser e API e tra API e S3.",
      "explanation": "Verifica entrambi i tratti di trasmissione."
    },
    {
      "id": "B",
      "text": "Dedurre TLS dal solo successo della scrittura dell'API in S3.",
      "explanation": "Il successo non mostra il metodo di cifratura."
    },
    {
      "id": "C",
      "text": "Verificare che l'oggetto usi SSE-KMS e la chiave KMS indicata.",
      "explanation": "Vanno verificati metodo e chiave applicati all'oggetto."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-103",
  "objectiveId": "encryption",
  "prompt": "Il team di sicurezza verifica la protezione di un indirizzo inviato dal browser all'API e dall'API a S3. Sono richiesti cifratura in transito e una chiave KMS indicata in S3. Scegliere due verifiche.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "Protezione dei dati AWS",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "Organizzazione dei confini di protezione",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
