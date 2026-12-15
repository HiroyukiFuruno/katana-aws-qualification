## fundamentals.data-protection.checkpoint.kms.v1
- locale: de
- revision: 3
- correct: C
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: 1b7148345c559378cfca100724e9104d8fedcf9ed6362dbc926158887c87ca9f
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.kms.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "KMS-Schlüssel und Zugriffsberechtigungen getrennt überprüfen",
  "prompt": "Ein Betreiber untersucht, warum die Ausführungsrolle einer Rechnungsanwendung ein mit SSE-KMS verschlüsseltes Amazon-S3-Objekt im selben AWS-Konto nicht lesen kann. Was ist zu prüfen, um zwischen fehlender S3-Lese- und AWS-KMS-Entschlüsselungsberechtigung zu unterscheiden? Wählen Sie eine Antwort.",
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
      "text": "Die ARN des von der Anwendung verwendeten KMS-Schlüssels prüfen und bei identifizierbarem Schlüssel annehmen, dass Entschlüsselung erlaubt ist.",
      "explanation": "Eine ARN identifiziert den Schlüssel. Sie zu kennen erteilt der Ausführungsrolle keine Entschlüsselungsberechtigung."
    },
    {
      "id": "B",
      "text": "Bei erlaubtem Lesen der Ausführungsrolle im S3-Bucket annehmen, dass auch die AWS-KMS-Entschlüsselungsberechtigung erteilt ist.",
      "explanation": "S3-Leseberechtigung und Entschlüsselungsberechtigung für den KMS-Schlüssel sind getrennt."
    },
    {
      "id": "C",
      "text": "Getrennt prüfen, ob die Ausführungsrolle für das Zielobjekt s3:GetObject und für den Zielschlüssel kms:Decrypt ausführen darf.",
      "explanation": "Neben S3-Zulassungen und -Ablehnungen sind bei KMS der verwendete Pfad zu prüfen, etwa direkte Schlüsselpoli­cy-, IAM-Delegierungs- oder Grant-Zulassungen."
    },
    {
      "id": "D",
      "text": "Bei erlaubter Entschlüsselung in AWS KMS die S3-Objektleseberechtigung nicht prüfen.",
      "explanation": "Ohne S3-Zugriff kann das Objekt trotz erlaubter Entschlüsselung nicht gelesen werden."
    }
  ],
  "source": {
    "label": "AWS KMS-Schlüsselrichtlinien",
    "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
  },
  "learning": {
    "reason": "Damit lassen sich die Autorisierungsgrenzen für Daten und Schlüssel überprüfen.",
    "concept": "KMS-Berechtigungen"
  }
}
```
