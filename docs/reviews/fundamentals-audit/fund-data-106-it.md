## fund-data-106
- locale: it
- revision: 3
- correct: A,C
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 17d5fbf38df44ba1b6f625cac5049306c51c126d2ca1254a97aad50ef2d07f5e
- source URLs: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display URL: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- display sources: https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html=>https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret ARN/key ARNを変えてもGetSecretValueとkms:Decryptを対象resource限定する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Consentire kms:Decrypt nella policy IAM del ruolo per l'ARN della chiave KMS.",
      "explanation": "Oltre a leggere il secret, il ruolo deve poter decrittografare con la chiave."
    },
    {
      "id": "B",
      "text": "Consentire kms:* per tutte le chiavi KMS dell'account.",
      "explanation": "Supera la necessità di decrittografare con una sola chiave."
    },
    {
      "id": "C",
      "text": "Verificare che la key policy abiliti l'uso della chiave tramite policy IAM dell'account.",
      "explanation": "La policy IAM del ruolo può così consentire la decrittografia."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-106",
  "objectiveId": "kms",
  "prompt": "Un'applicazione deve ottenere credenziali database da AWS Secrets Manager. Il secret usa una chiave KMS gestita dal cliente nello stesso account. L'accesso è limitato all'ARN del secret. Scegliere due misure necessarie per la decrittografia IAM.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "correct",
  "source": {
    "label": "Accesso e autorizzazioni delle chiavi AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html"
  },
  "title": "Privilegio minimo",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
