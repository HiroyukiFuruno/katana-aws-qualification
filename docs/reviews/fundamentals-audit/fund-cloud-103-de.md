## fund-cloud-103
- locale: de
- revision: 3
- correct: A,B
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: 2f73a99bb52010bf3d7ed30cb25843557f8572319edf314be12c39b7a154baf8
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを別サービスへ変えても、初期費用/運用費用と需要変動の比較を分離する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Die normale Nutzung messen und mit einer Konfiguration beginnen, die vor Monatsende auf die benötigte Kapazität erhöht werden kann.",
      "explanation": "Die normale Kapazität aus Messungen bestimmen und eine Erhöhung der Instanzanzahl für das Monatsende ermöglichen."
    },
    {
      "id": "B",
      "text": "Die zusätzlich erhöhten Rechenressourcen nach Ende der Aggregation reduzieren.",
      "explanation": "So wird unnötiger Betrieb bei geringer Auslastung reduziert."
    },
    {
      "id": "C",
      "text": "Alle Ressourcen immer mit ihrer maximalen Menge betreiben.",
      "explanation": "Die dauerhaft maximale Menge bildet die Auslastungsschwankung nicht in den Kosten ab."
    },
    {
      "id": "D",
      "text": "Bedingungen und Grenzen der automatischen Anpassung nicht prüfen.",
      "explanation": "Auch bei Automatisierung müssen Bedingungen und Grenzen geprüft werden."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-103",
  "objectiveId": "cloud-1",
  "prompt": "Ein Betriebsteam eines Bestellsystems überprüft die Rechenressourcen, weil die Auftragsaggregation nur am Monatsende zunimmt. Wählen Sie zwei Möglichkeiten, die Verarbeitungskapazität am Monatsende zu sichern, ohne im Normalbetrieb überschüssige Rechenressourcen zu betreiben.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Last, die nur am Monatsende steigt",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
