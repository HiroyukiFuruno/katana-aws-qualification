## fund-data-102
- locale: it
- revision: 2
- correct: A
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: f39191cdff8ded2181bcfccbf710e4736e22c00da0c26d79b0a067382096f21f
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Se confermi che viene utilizzato HTTPS, puoi concludere che la fattura è stata archiviata con la chiave KMS specificata.",
      "explanation": "HTTPS protegge le comunicazioni. Devi verificare separatamente il metodo di crittografia e la chiave dell’oggetto archiviato in S3."
    },
    {
      "id": "B",
      "text": "Verificare che il metodo di crittografia della fattura archiviata sia SSE-KMS e che la chiave sia quella specificata dall’organizzazione.",
      "explanation": "In questo modo puoi verificare se l’oggetto archiviato soddisfa i requisiti di protezione dei dati."
    },
    {
      "id": "C",
      "text": "Verificare che il ruolo di esecuzione utilizzato dall’applicazione per scrivere disponga dell’autorizzazione a usare la chiave KMS di destinazione.",
      "explanation": "Oltre alle autorizzazioni che consentono le scritture in S3, verifica le autorizzazioni di utilizzo della chiave richieste da SSE-KMS."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-102",
  "objectiveId": "encryption",
  "prompt": "Un amministratore Web archivia in S3 le fatture ricevute tramite HTTPS. L’organizzazione richiede che le fatture archiviate utilizzino una chiave KMS specificata. Seleziona l’unica valutazione errata durante la verifica di questo requisito.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon S3 SSE-KMS",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
  },
  "title": "Protezione dei dati inattivi",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
