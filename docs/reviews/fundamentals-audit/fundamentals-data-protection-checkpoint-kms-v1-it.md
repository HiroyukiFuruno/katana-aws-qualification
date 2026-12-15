## fundamentals.data-protection.checkpoint.kms.v1
- locale: it
- revision: 3
- correct: C
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 0d15991d0bf89561a66dfa4fddb451ef8210f98489a99a01b287c93edee5bd7b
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.kms.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Verificare separatamente la chiave KMS e le autorizzazioni di accesso",
  "prompt": "Un operatore indaga perché il ruolo di esecuzione di un'applicazione di fatturazione non può leggere un oggetto Amazon S3 cifrato con SSE-KMS nello stesso account AWS. Cosa deve verificare per distinguere la mancanza di lettura S3 da quella di decrittografia KMS?",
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
      "text": "Verificare l'ARN della chiave KMS e concludere che conoscerla autorizzi la decrittografia.",
      "explanation": "L'ARN identifica la chiave ma non concede il permesso di decrittografare."
    },
    {
      "id": "B",
      "text": "Se il ruolo può leggere il bucket S3, concludere che può anche decrittografare con KMS.",
      "explanation": "I permessi di lettura S3 e decrittografia KMS sono distinti."
    },
    {
      "id": "C",
      "text": "Verificare separatamente se il ruolo può eseguire s3:GetObject sull'oggetto e kms:Decrypt con la chiave.",
      "explanation": "Verificare il percorso KMS usato: policy della chiave, delega IAM o grant."
    },
    {
      "id": "D",
      "text": "Se KMS consente la decrittografia, non verificare la lettura dell'oggetto.",
      "explanation": "Senza accesso S3 l'oggetto non può essere ottenuto."
    }
  ],
  "source": {
    "label": "Policy delle chiavi AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "learning": {
    "reason": "In questo modo è possibile verificare i confini di autorizzazione dei dati e della chiave.",
    "concept": "Autorizzazioni KMS"
  }
}
```
