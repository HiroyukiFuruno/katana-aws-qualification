## fund-data-106
- locale: de
- revision: 3
- correct: A,C
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: d82e731cdfbe153c6ccf393eaaad2ae730c4a98e0bfec67083b9c226719c0566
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "In der IAM-Policy der Ausführungsrolle kms:Decrypt für die ARN des Ziel-KMS-Schlüssels erlauben.",
      "explanation": "Zusätzlich zum Secret-Abruf muss die Rolle mit dem Zielschlüssel entschlüsseln dürfen."
    },
    {
      "id": "B",
      "text": "In der IAM-Policy der Ausführungsrolle kms:* für alle KMS-Schlüssel des Kontos erlauben.",
      "explanation": "Benötigt wird nur die Entschlüsselung mit dem angegebenen Schlüssel; alle Schlüssel und Aktionen wären übermäßig."
    },
    {
      "id": "C",
      "text": "Prüfen, dass die Schlüssel-Policy die Nutzung des Zielschlüssels durch IAM-Policies des Kontos aktiviert.",
      "explanation": "Dann kann die IAM-Policy der Rolle die Entschlüsselung mit dem Zielschlüssel erlauben."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-106",
  "objectiveId": "kms",
  "prompt": "Ein Betreiber einer Bestellanwendung will der Ausführungsrolle das Abrufen von Datenbank-Zugangsdaten aus AWS Secrets Manager ermöglichen. Das Secret ist mit einem kundenverwalteten KMS-Schlüssel desselben Kontos verschlüsselt. Der Abruf wird auf die Secret-ARN beschränkt. Welche zwei Maßnahmen sind beim Erteilen der Entschlüsselungsberechtigung über eine IAM-Policy erforderlich?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "kms",
  "selectionPolarity": "correct",
  "source": {
    "label": "Zugriff und Berechtigungen für AWS-KMS-Schlüssel",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/control-access.html"
  },
  "title": "Prinzip der geringsten Rechte",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
