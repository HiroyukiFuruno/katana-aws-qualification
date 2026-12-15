## fund-data-105
- locale: it
- revision: 4
- correct: A
- asset SHA: c29eeeac56ba43701810cb11536e05db19f24beeecb8d7c1a086ee2c7f978009
- question SHA: 9a039524b268b45d5adcc760f77e5d971941673f937ff43012ad97e650a06534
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
- condition-change: 条件変更: IAM allowを追加してもkey policyが委任しなければDecrypt不可というKMS評価境界は維持する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Poiché la policy IAM lo consente, il ruolo può decrittografare con la chiave nella configurazione attuale.",
      "explanation": "La key policy non abilita IAM e non esistono autorizzazione diretta o grant; IAM da solo non basta."
    },
    {
      "id": "B",
      "text": "Per gestire l'autorizzazione con IAM, la key policy deve abilitare le policy IAM dell'account.",
      "explanation": "Solo allora la policy IAM del ruolo può concedere l'uso della chiave."
    },
    {
      "id": "C",
      "text": "Se la key policy abilita IAM, il ruolo ha kms:Decrypt e non c'è un rifiuto esplicito, non serve un grant.",
      "explanation": "Il percorso basato su IAM può funzionare senza grant aggiuntivo."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-105",
  "objectiveId": "kms",
  "prompt": "La policy IAM del ruolo di esecuzione consente kms:Decrypt per una chiave KMS gestita dal cliente nello stesso account. La key policy non abilita IAM, non autorizza direttamente il ruolo e non esiste un grant. Quale affermazione è errata?",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Policy delle chiavi AWS KMS",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "Autorizzazione KMS",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
