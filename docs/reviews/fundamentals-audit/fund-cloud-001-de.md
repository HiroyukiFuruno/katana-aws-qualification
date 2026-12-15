## fund-cloud-001
- locale: de
- revision: 4
- correct: B
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: a5c5f0d633ae22df6d1a6182e79aa01af1c4cb47eb60ad003560376c6bf14701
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
- condition-change: 条件変更: managed serviceを変えても、AWS側の基盤責任と利用者側の設定/データ責任の境界を確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Den vom Nutzer festgelegten öffentlichen Zugriff auf Daten.",
      "explanation": "Der Nutzer legt den öffentlichen Zugriff auf Daten fest."
    },
    {
      "id": "B",
      "text": "Die physische Sicherheitsverwaltung der AWS-Einrichtungen.",
      "explanation": "Dies ist die Verantwortung für die von AWS verwaltete physische Infrastruktur."
    },
    {
      "id": "C",
      "text": "Die Aktualisierung des vom Nutzer installierten EC2-Gastbetriebssystems.",
      "explanation": "Der Nutzer verwaltet das EC2-Gastbetriebssystem."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-001",
  "objectiveId": "cloud-2",
  "prompt": "Ein Team betreibt seine Geschäftsanwendung auf EC2 und klärt Zuständigkeiten für Störungsbehebung und Wartung. Wählen Sie im Modell der geteilten Verantwortung mit AWS eine von AWS übernommene Aufgabe.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Geteilte Verantwortung",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
