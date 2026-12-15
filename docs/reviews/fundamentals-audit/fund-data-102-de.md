## fund-data-102
- locale: de
- revision: 2
- correct: A
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: b3775019abd7b1e6ad5caeb00c3a9ca6add0c8521b9cc87ee7f3c522b270c712
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: keyを別CMKへ変えてもSSE-KMS指定keyと実行roleのkms:Decryptを別確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Wenn Sie bestätigen, dass HTTPS verwendet wird, können Sie daraus schließen, dass die Rechnung mit dem angegebenen KMS-Schlüssel gespeichert wurde.",
      "explanation": "HTTPS schützt die Kommunikation. Die Verschlüsselungsmethode und der Schlüssel des in S3 gespeicherten Objekts müssen separat überprüft werden."
    },
    {
      "id": "B",
      "text": "Überprüfen, ob die Verschlüsselungsmethode der gespeicherten Rechnung SSE-KMS ist und ob der Schlüssel dem von der Organisation angegebenen Schlüssel entspricht.",
      "explanation": "Damit lässt sich überprüfen, ob das gespeicherte Objekt die Anforderungen an den Datenschutz erfüllt."
    },
    {
      "id": "C",
      "text": "Überprüfen, ob die vom Anwendungsprogramm zum Schreiben verwendete Ausführungsrolle über die Berechtigung zur Nutzung des Ziel-KMS-Schlüssels verfügt.",
      "explanation": "Zusätzlich zu den Berechtigungen für Schreibvorgänge in S3 müssen die für SSE-KMS erforderlichen Berechtigungen zur Schlüsselnutzung überprüft werden."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-data-102",
  "objectiveId": "encryption",
  "prompt": "Ein Webadministrator speichert über HTTPS empfangene Rechnungen in S3. Die Organisation schreibt vor, dass die gespeicherten Rechnungen einen bestimmten KMS-Schlüssel verwenden. Wählen Sie die eine falsche Beurteilung bei der Überprüfung dieser Anforderung aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "encryption",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon S3 SSE-KMS",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingKMSEncryption.html"
  },
  "title": "Schutz im Ruhezustand",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
