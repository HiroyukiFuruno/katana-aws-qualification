## fund-cloud-102
- locale: de
- revision: 3
- correct: B
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: 946aa83340499fa73e076378ed5f06ead8c4ff125d6d0ab1b5887ecea2b895f2
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 利用量を事前確定できる場合でもcapacity planningの意味は変わるが、cloudの可変支出との比較軸は維持。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Die Gebühren für die zurückgehaltene Festplatte und die gespeicherten Daten prüfen.",
      "explanation": "Gebühren für Speicherressourcen können auch nach dem Stoppen der Rechenleistung weiter anfallen."
    },
    {
      "id": "B",
      "text": "Da die Instanz gestoppt wurde, fallen auch für das behaltene EBS-Volume keine Gebühren an.",
      "explanation": "Die On-Demand-EC2-Gebühr endet beim Stoppen, für ein behaltenes EBS-Volume fallen jedoch weiterhin Gebühren an."
    },
    {
      "id": "C",
      "text": "Für den Neustart benötigte Daten von nicht benötigten Ressourcen trennen.",
      "explanation": "Den Zweck der Aufbewahrung bestätigen und Kosten- sowie Neustartanforderungen ordnen."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-102",
  "objectiveId": "cloud-1",
  "prompt": "Ein Betreiber stoppt eine On-Demand-EC2-Instanz für einen nächtlichen Batch. Das EBS-Volume mit den Ergebnisdaten bleibt erhalten, damit der Batch später neu gestartet werden kann. Wählen Sie eine falsche Aussage zu den Kosten nach dem Stoppen und zur Ressourcenverwaltung für den Neustart.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Nach dem Anhalten verbleibende Kosten",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
