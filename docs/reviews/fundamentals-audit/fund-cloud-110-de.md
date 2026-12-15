## fund-cloud-110
- locale: de
- revision: 3
- correct: A
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: ecade87267e8b31eae58bdfe2c09bd0fe0a9e95499a307ab3e48149aa387338d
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
- condition-change: 条件変更: 信頼性目標を変えても、failure recovery設計と可用性/運用手順を明示する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Welche Benutzer und Geschäftsabläufe wären bei einem Ausfall der Bestellwebsite in welchem Umfang betroffen, und wie viele Minuten oder Stunden Ausfallzeit können toleriert werden?",
      "explanation": "Die Auswirkungen auf das Geschäft und die akzeptable Ausfallzeit werden zu Anforderungen an die Kontinuität."
    },
    {
      "id": "B",
      "text": "Soll unabhängig vom Ziel die Anzahl der Rechenressourcen maximiert werden?",
      "explanation": "Anhand der Anzahl der Ressourcen allein lassen sich weder die erforderliche Verarbeitungskapazität noch der Umfang eines Ausfalls bestimmen."
    },
    {
      "id": "C",
      "text": "Soll auf die Prüfung der geschäftlichen Auswirkungen eines Ausfalls und der akzeptablen Ausfallzeit verzichtet werden, weil die Cloud genutzt wird?",
      "explanation": "Auch in der Cloud müssen die geschäftlichen Auswirkungen und die akzeptable Ausfallzeit geprüft werden."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-110",
  "objectiveId": "cloud-4",
  "prompt": "Das Betriebsteam überprüft die Systemarchitektur für den Fall, dass die Bestellwebsite ausfällt. Wählen Sie eine Frage aus, die vor dem Vergleich der Optionen an den Fachbereich gestellt werden sollte.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Säule der Zuverlässigkeit",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Bewertung der Verfügbarkeit",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
