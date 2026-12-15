## fund-data-101
- locale: de
- revision: 2
- correct: A
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: 4fe844b06e39b8fc92fe99b6406ad60e7b1d2639a431e0076f410f660acb6f01
- source URLs: https://docs.aws.amazon.com/security/latest/userguide/data-protection.html|https://docs.aws.amazon.com/IAM/latest/UserGuide/data-protection.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/encryption-best-practices/encryption-best-practices.html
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
- condition-change: 条件変更: HTTPS区間をAPI→S3へ変えても各TLS区間を別確認し、保存時暗号化はSSE-KMS等を別に検証する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "HTTPS/TLS verwenden",
      "explanation": "HTTPS/TLS schützt Daten während der Übertragung."
    },
    {
      "id": "B",
      "text": "Nur die Verschlüsselung von S3-Daten im Ruhezustand aktivieren",
      "explanation": "Die Verschlüsselung des Speicherziels allein schützt den Weg bis zur API nicht."
    },
    {
      "id": "C",
      "text": "Den Namen des KMS-Schlüssels protokollieren",
      "explanation": "Das Anzeigen von Schlüsselinformationen verschlüsselt die Kommunikation nicht."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-101",
  "objectiveId": "encryption",
  "prompt": "Ein Webadministrator möchte verhindern, dass Dritte auf dem Kommunikationsweg Kundeninformationen lesen können, wenn diese von einem Browser an eine Bestell-API gesendet werden. Wählen Sie eine Einstellung aus, die diese Anforderung direkt erfüllt.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS-Datenschutz",
    "url": "https://docs.aws.amazon.com/security/latest/userguide/data-protection.html"
  },
  "title": "Schutz während der Übertragung",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
