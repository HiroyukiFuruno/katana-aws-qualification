## fund-data-104
- locale: de
- revision: 3
- correct: B,C
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: c91b7c63f7bd5283c0d1c706ece035f32af2a4138bdb18a95d834cb08357e2e3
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Prüfen, ob die Ausführungsrolle das Zielobjekt lesen und mit dem Ziel-KMS-Schlüssel entschlüsseln darf.",
      "explanation": "Objektabruf und Entschlüsselung sind getrennte Vorgänge und werden getrennt geprüft."
    },
    {
      "id": "B",
      "text": "Wenn der KMS-Schlüssel nach Namen gefunden werden kann, annehmen, dass Entschlüsselung erlaubt ist, und die Berechtigung nicht prüfen.",
      "explanation": "Die Identifizierung des Schlüssels beweist keine kms:Decrypt-Berechtigung der Rolle."
    },
    {
      "id": "C",
      "text": "Nur die Vertrauens-Policy der Ausführungsrolle prüfen und bei erfolgreicher Rollenübernahme den S3-Lesezugriff als erlaubt ansehen.",
      "explanation": "Die Vertrauens-Policy bestimmt den Übernehmer; S3-Lese- und KMS-Entschlüsselungsrechte müssen separat geprüft werden."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-data-104",
  "objectiveId": "kms",
  "prompt": "Der Betreiber der Bestell-API erhält beim Lesen eines mit SSE-KMS verschlüsselten S3-Objekts über die Ausführungsrolle AccessDenied. Die API hat die Rolle bereits angenommen. Welche zwei Aussagen sind zur Untersuchung oder Behebung falsch?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS-KMS-Schlüsselrichtlinien",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMS-Nutzungsberechtigungen",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
