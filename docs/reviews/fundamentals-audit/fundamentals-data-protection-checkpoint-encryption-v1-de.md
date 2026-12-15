## fundamentals.data-protection.checkpoint.encryption.v1
- locale: de
- revision: 3
- correct: A
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: ca5bae784b04b4fdf37d45a71694cd9e0d67ac006f618d1056dc00f89ce8bae9
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: TLS区間やS3 bucketを変えても転送中と保存時暗号化、指定keyを別々に確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.encryption.v1",
  "revision": 3,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Daten während der Übertragung und im Ruhezustand getrennt schützen",
  "prompt": "Ein Entwickler des Bestellsystems speichert eine vom Nutzerbrowser an die Bestell-API gesendete Rechnung von der Bestell-API in Amazon S3. Die Organisation verlangt HTTPS auf beiden Abschnitten, Browser zur API und API zu S3, sowie SSE-KMS mit einem angegebenen KMS-Schlüssel für in S3 gespeicherte Objekte. Wählen Sie eine Methode zur Prüfung beider Anforderungen.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "encryption",
  "sectionId": "encryption",
  "application": "integrate",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Prüfen, dass auf beiden Abschnitten tatsächlich HTTPS verwendet wurde, und dass auf das S3-Objekt SSE-KMS sowie der angegebene KMS-Schlüssel angewendet wurden.",
      "explanation": "Die Verschlüsselung der Übertragung wird auf beiden Abschnitten geprüft; die Verschlüsselung im Ruhezustand anhand von Verfahren und Schlüssel des S3-Objekts."
    },
    {
      "id": "B",
      "text": "HTTPS zwischen Browser und Bestell-API sowie die Anwendung des angegebenen KMS-Schlüssels auf das S3-Objekt prüfen.",
      "explanation": "HTTPS zwischen Bestell-API und S3 wird nicht geprüft. Eine Verschlüsselung in S3 verschlüsselt nicht automatisch die vorherige Übertragung."
    },
    {
      "id": "C",
      "text": "HTTPS auf beiden Abschnitten prüfen und die Standardverschlüsselung von S3 als ausreichend ansehen.",
      "explanation": "Aus SSE-S3, das bei der Standardverschlüsselung verwendet wird, ist nicht ersichtlich, dass der angegebene KMS-Schlüssel angewendet wurde."
    },
    {
      "id": "D",
      "text": "HTTPS auf beiden Abschnitten und SSE-KMS des S3-Objekts prüfen, aber den verwendeten Schlüssel nicht ermitteln.",
      "explanation": "Auch bei SSE-KMS muss geprüft werden, ob tatsächlich der von der Organisation angegebene Schlüssel verwendet wurde."
    }
  ],
  "source": {
    "label": "Amazon S3-Standardverschlüsselung",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/default-bucket-encryption.html"
  },
  "learning": {
    "reason": "Kommunikation und Speicherung sind getrennte Grenzen.",
    "concept": "Daten während der Übertragung und im Ruhezustand"
  }
}
```
