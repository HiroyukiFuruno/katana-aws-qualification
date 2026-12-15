## fund-data-103
- locale: de
- revision: 3
- correct: A,C
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: 53a07edd851f4d8059c58fa8b444d1e9bbff7eb6023616a6c5f267191ccb4fca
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
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Prüfen, dass TLS sowohl zwischen Browser und API als auch zwischen API und S3 verwendet wird.",
      "explanation": "Damit werden beide Übertragungsabschnitte geprüft."
    },
    {
      "id": "B",
      "text": "Bei erfolgreichem Schreiben der API nach S3 annehmen, dass diese Übertragung TLS verwendet.",
      "explanation": "Der Schreiberfolg zeigt die tatsächliche Verschlüsselungsmethode nicht."
    },
    {
      "id": "C",
      "text": "Prüfen, dass das gespeicherte S3-Objekt mit SSE-KMS und dem angegebenen KMS-Schlüssel verschlüsselt ist.",
      "explanation": "Für die Speicherung müssen Verfahren und Schlüssel des Objekts geprüft werden."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-data-103",
  "objectiveId": "encryption",
  "prompt": "Ein Sicherheitsteam des Bestellsystems prüft den Schutz einer Adresse, die vom Browser an die Bestell-API und von dort zur Speicherung an S3 gesendet wird. Gefordert sind Verschlüsselung während der Übertragung und ein angegebener KMS-Schlüssel bei der S3-Speicherung. Wählen Sie zwei Prüfungen.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS-Datenschutz",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "Schutzgrenzen ordnen",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
