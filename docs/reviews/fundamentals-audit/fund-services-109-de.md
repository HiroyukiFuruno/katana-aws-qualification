## fund-services-109
- locale: de
- revision: 3
- correct: A,E
- asset SHA: e2c2e3af9bc1704e275fd46655d8baede427b36a9f6a5f6c82d428bf093bc892
- question SHA: 09e8e2eebf270a053e09a3aa0a49e6bbd0cc58174f57fef485203641f167b2b7
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: OS常駐処理を要求するならS3単独は不適、到着イベントの短時間変換を外すならLambda選定は設問外。検索がキー中心ならDynamoDB、IAMは写真保存先ではなく認可に限定する。
- locale reading judgement: de は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "Die Originalfotos in einer IAM-Richtlinie speichern.",
      "explanation": "Eine IAM-Richtlinie definiert Zugriffsberechtigungen."
    },
    {
      "id": "B",
      "text": "Die Originalfotos in S3 speichern.",
      "explanation": "Fotos können als Objekte gespeichert werden."
    },
    {
      "id": "C",
      "text": "Eine durch ein Eintreffereignis ausgelöste Lambda-Transformation vergleichen.",
      "explanation": "Dies eignet sich für eine kurze, ereignisgesteuerte Verarbeitung."
    },
    {
      "id": "D",
      "text": "Die Datenbank anhand der Suchanforderungen für Beiträge auswählen.",
      "explanation": "Die Suchmethode und die Anforderungen an die Konsistenz vergleichen."
    },
    {
      "id": "E",
      "text": "Einen im Betriebssystem dauerhaft laufenden Dienst ausschließlich mit S3 ausführen.",
      "explanation": "S3 ist keine Umgebung zur Ausführung von Berechnungen."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-services-109",
  "objectiveId": "composition",
  "prompt": "Das Entwicklungsteam einer Foto-Sharing-App speichert veröffentlichte Fotos, erstellt beim Empfang Miniaturansichten und ermöglicht es den Benutzern, ihre Beiträge zu durchsuchen. Wählen Sie zwei Punkte aus, die bei der Aufteilung der Verarbeitung in AWS falsch sind.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Übersicht über AWS-Speicherdienste",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
  },
  "title": "Kombination: Anforderungen nach Verantwortlichkeiten aufteilen",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
