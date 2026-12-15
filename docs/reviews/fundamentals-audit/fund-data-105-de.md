## fund-data-105
- locale: de
- revision: 4
- correct: A
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: 15d77d0b8008ff45a5b66d2aa01a2d44575ecabe040718eecaf49fd689b0d7a3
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Da die IAM-Policy der Ausführungsrolle die Aktion erlaubt, kann sie mit der aktuellen Konfiguration den Zielschlüssel zur Entschlüsselung verwenden.",
      "explanation": "Die Schlüssel-Policy aktiviert IAM nicht, und es gibt weder direkte Erlaubnis noch Grant. Die IAM-Erlaubnis allein genügt nicht."
    },
    {
      "id": "B",
      "text": "Wenn die Berechtigung über eine IAM-Policy verwaltet werden soll, muss die Schlüssel-Policy die Berechtigung über IAM-Policies des Kontos aktivieren.",
      "explanation": "Erst dann kann die IAM-Policy der Rolle eine Berechtigung für den Zielschlüssel wirksam erteilen."
    },
    {
      "id": "C",
      "text": "Wenn die Schlüssel-Policy IAM-Berechtigungen aktiviert, kms:Decrypt für die Rolle erlaubt ist und keine ausdrückliche Ablehnung vorliegt, ist kein Grant erforderlich.",
      "explanation": "Für die IAM-basierte Nutzung desselben Kontos ist ein zusätzlicher Grant nicht nötig, wenn dieser Berechtigungspfad wirksam ist."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-105",
  "objectiveId": "kms",
  "prompt": "Ein Betreiber der Bestellverarbeitung hat in der IAM-Policy der Ausführungsrolle kms:Decrypt für einen kundenverwalteten KMS-Schlüssel desselben AWS-Kontos erlaubt. Die Schlüssel-Policy aktiviert keine Berechtigungen durch IAM-Policies, erlaubt die Rolle nicht direkt und es gibt keinen Grant. Welche Aussage ist falsch?",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "kms",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS-KMS-Schlüsselrichtlinien",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "title": "KMS-Autorisierung",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
