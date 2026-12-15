## fund-data-104
- locale: it
- revision: 3
- correct: B,C
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 64a62c60ef26a1db5f44ed149128d97ebad2bfb515225a4c31f2842a2c095ab4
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: roleを別主体へ変えてもS3 read、KMS decrypt、trust policyを分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Verificare che il ruolo possa leggere l'oggetto e decrittografare con la chiave KMS.",
      "explanation": "Ottenere e decrittografare l'oggetto sono operazioni separate."
    },
    {
      "id": "B",
      "text": "Se la chiave è trovata per nome, supporre che la decrittografia sia permessa senza verificare il diritto.",
      "explanation": "Identificare la chiave non dimostra che il ruolo possieda kms:Decrypt."
    },
    {
      "id": "C",
      "text": "Verificare solo la trust policy e considerare autorizzata la lettura S3 se il ruolo può essere assunto.",
      "explanation": "La trust policy controlla l'assunzione; i permessi S3 e KMS vanno verificati separatamente."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-104",
  "objectiveId": "kms",
  "prompt": "L'API riceve AccessDenied quando legge con il ruolo di esecuzione un oggetto S3 cifrato con SSE-KMS. L'API ha già assunto il ruolo. Quali due affermazioni sono errate per l'indagine o la correzione?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Policy delle chiavi AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "Autorizzazioni di utilizzo di KMS",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
