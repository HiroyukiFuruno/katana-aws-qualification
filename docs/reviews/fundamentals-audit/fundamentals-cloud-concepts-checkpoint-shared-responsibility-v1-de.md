## fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1
- locale: de
- revision: 3
- correct: B
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: cff2b9c583fe93ab2e0678db98397eb1fc18f39472dcb8fea748c9e8771f2373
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: EC2/S3等サービスを変えても、AWS基盤と利用者設定・データの責任分担はサービスモデルに応じて確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
  "sectionId": "shared-responsibility",
  "objectiveId": "cloud-2",
  "prompt": "Ein Betreiber einer internen Anwendung entdeckt eine Schwachstelle in einer Abhängigkeitsbibliothek einer selbst auf EC2 installierten Anwendung. Wählen Sie unter Berücksichtigung der Verantwortungsaufteilung mit AWS eine geeignete Handlung des Betreibers.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "Das Update der Bibliothek im eigenen Unternehmen planen und danach die Funktion der Anwendung prüfen.",
      "explanation": "Der EC2-Nutzer ist für selbst installierte Anwendungen und deren Abhängigkeitsbibliotheken einschließlich ihrer Updates verantwortlich."
    },
    {
      "id": "A",
      "text": "Warten, bis AWS die Abhängigkeitsbibliothek der Anwendung aktualisiert.",
      "explanation": "Die Wartungsverantwortung für eine Abhängigkeitsbibliothek geht nicht automatisch auf AWS über."
    },
    {
      "id": "C",
      "text": "Wegen der geteilten Verantwortung keinen Verantwortlichen für das Update bestimmen.",
      "explanation": "Geteilte Verantwortung bedeutet nicht, Zuständigkeiten unklar zu lassen."
    },
    {
      "id": "D",
      "text": "Das Rechenzentrum um einen Patch der Anwendung bitten.",
      "explanation": "Der Schutz physischer Einrichtungen und die Aktualisierung einer Anwendung auf EC2 sind Verantwortlichkeiten verschiedener Ebenen."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS: Modell der geteilten Verantwortung",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Was AWS übernimmt und was Sie selbst schützen müssen",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
