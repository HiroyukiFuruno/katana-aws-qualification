## fund-cloud-112
- locale: de
- revision: 4
- correct: B,C
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: 4dc59e3bcaed1da0bdd806ee3d916dc8e49d88fb30c98da9a09ddb0bad29b601
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを変えても、障害検知・復旧・複数AZの設計を信頼性柱の観点で比較する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Die Kapazitätsmaßnahme gegen die Bestellspitze getrennt von der Verfügbarkeitsmaßnahme gegen den Ausfall von AZ-a betrachten.",
      "explanation": "Kapazität und Ausfallbereich sind unterschiedliche Ziele."
    },
    {
      "id": "B",
      "text": "Wenn die Rechenkapazität erhöht wird, kann man alle Ressourcen in AZ-a belassen und während ihres Ausfalls weiter Bestellungen annehmen.",
      "explanation": "Mehr Ressourcen in derselben AZ lassen während ihres Ausfalls keine nutzbare Rechenkapazität übrig."
    },
    {
      "id": "C",
      "text": "Bei einer Verteilung auf mehrere AZs müssen zusätzlicher Betriebsaufwand und Kosten nicht betrachtet werden.",
      "explanation": "Zusätzliche Ressourcen, Betriebsaufwand und Kosten mehrerer AZs müssen verglichen werden."
    },
    {
      "id": "D",
      "text": "Für jede Konfiguration das Kapazitätsmangelrisiko und die Bedingungen für die Bestellannahme bei Ausfall von AZ-a prüfen.",
      "explanation": "Eine getrennte Bewertung von Lastspitze und AZ-Ausfall ermöglicht den Vergleich, wie lange jede Konfiguration Bestellungen annehmen kann."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cloud-112",
  "objectiveId": "cloud-4",
  "prompt": "Ein Betriebsteam plant eine Konfiguration, die eine Bestellspitze während eines Verkaufs bewältigt und auch bei Ausfall von AZ-a Bestellungen annimmt. Wählen Sie zwei falsche Aussagen zur Beurteilung dieser Anforderung.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Säule der Zuverlässigkeit",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Last und Ausfälle unterscheiden",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
