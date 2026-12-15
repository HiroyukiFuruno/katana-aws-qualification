## fund-services-110
- locale: de
- revision: 3
- correct: C,D
- asset SHA: e2c2e3af9bc1704e275fd46655d8baede427b36a9f6a5f6c82d428bf093bc892
- question SHA: 3a6442d6672b3986591bfd58742153b9769bfa7dbca0cfeb0f4d654a8539de8f
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: 追跡番号の単純キー検索だけならDynamoDBも候補だが、要件を先に分解する手順は維持。画像保存と履歴検索の責務を一サービスへ固定する条件はない。
- locale reading judgement: de は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "Ordnen, wer was und wann verarbeitet.",
      "explanation": "Dies liefert die Grundlage für die Entscheidung über die Ausführungsmethode."
    },
    {
      "id": "B",
      "text": "Die Datenform und die Suchmethode prüfen.",
      "explanation": "Dies ist für die Auswahl von Speicher und Datenbank erforderlich."
    },
    {
      "id": "C",
      "text": "Zuerst bekannte Services auswählen und die Anforderungen anschließend daran anpassen.",
      "explanation": "Die Anforderungen zuerst aufteilen und vergleichen."
    },
    {
      "id": "D",
      "text": "Alle Verantwortlichkeiten immer nur einem Service übertragen.",
      "explanation": "Eine Kombination von Services nach Verantwortlichkeit in Betracht ziehen."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-services-110",
  "objectiveId": "composition",
  "prompt": "Das Entwicklungsteam eines Lieferdienstes speichert die von Zustellern erhaltenen Bilder und erstellt eine Funktion, mit der sich der Lieferverlauf anhand der Sendungsnummer durchsuchen lässt. Wählen Sie zwei Punkte aus, die als Schritte zur Auswahl von AWS-Services falsch sind.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "title": "Kombination: Anforderungen nach Verantwortlichkeiten aufteilen",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
