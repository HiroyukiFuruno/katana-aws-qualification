## fund-cloud-106
- locale: de
- revision: 3
- correct: C,D
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: 60c530cd05bb6c7431cddae150f3221a69887c50fe3418004aa3402ef278924a
- source URLs: https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display sources: https://aws.amazon.com/compliance/shared-responsibility-model/=>https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: S3等へ変えても暗号化設定/アクセス権など利用者設定責任は残る。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Der vom Kunden verwaltete Umfang hängt von den verwendeten Services ab.",
      "explanation": "Die von AWS verwalteten Ebenen und die vom Kunden verwalteten Ebenen unterscheiden sich je nach Service."
    },
    {
      "id": "B",
      "text": "Der Kunde muss prüfen, wer auf die in S3 gespeicherten Daten zugreifen kann.",
      "explanation": "Die Datenberechtigungen liegen in der Verantwortung des Kunden."
    },
    {
      "id": "C",
      "text": "Bei einem verwalteten Service muss der Kunde keine Sicherheitseinstellungen mehr vornehmen.",
      "explanation": "Die Verantwortung für die Daten und Zugriffsberechtigungen bleibt beim Kunden."
    },
    {
      "id": "D",
      "text": "AWS ist sowohl für die Aktualisierung des EC2-Gastbetriebssystems als auch für die Zutrittskontrolle zu den AWS-Einrichtungen verantwortlich.",
      "explanation": "Der Kunde ist für das EC2-Gastbetriebssystem verantwortlich, während AWS für die Sicherheit der physischen Einrichtungen zuständig ist."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-106",
  "objectiveId": "cloud-2",
  "prompt": "Ein Team, das in S3 gespeicherte Daten und eine auf EC2 ausgeführte Anwendung verwendet, überprüft die jeweiligen Verantwortungsbereiche von AWS und dem Kunden. Wählen Sie zum Modell der geteilten Verantwortung die zwei falschen Aussagen aus.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Modell der geteilten Verantwortung",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Verantwortlichkeiten, die auch bei verwalteten Services bestehen bleiben",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
