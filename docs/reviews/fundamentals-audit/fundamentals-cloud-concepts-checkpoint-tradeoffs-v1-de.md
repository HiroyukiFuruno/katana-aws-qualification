## fundamentals.cloud-concepts.checkpoint.tradeoffs.v1
- locale: de
- revision: 3
- correct: A,B
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: dfa546c4857be8e9bb2b3c8fb2031347cd6c6a5a74b814266fee37b846ec6bac
- source URLs: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/
- AWS URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display sources: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html=>https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: RTO/RPOやコスト制約を変えても、単一AZ依存を避け、要件に応じて冗長化と運用コストを比較する.
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.tradeoffs.v1",
  "sectionId": "tradeoffs",
  "objectiveId": "cloud-4",
  "prompt": "Ein Betriebsteam für die Auftragsaggregation führt die normale tägliche Aggregation fort und bereitet sich auf eine einstündige Mehrbelastung am Monatsende vor. Die normale Aggregation muss auch bei Ausfall einer Availability Zone (AZ) fortgesetzt werden. Wählen Sie zwei Punkte, die beim Vergleich von Konfigurationen für ein Gleichgewicht zwischen Kosten und Kontinuität zuerst zu prüfen sind.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Optionen vergleichen, die die Rechenkapazität für die hohe Auslastung am Monatsende vorübergehend erhöhen.",
      "explanation": "Eine Kapazität passend zu Auslastung und Zeitraum vermeidet überschüssige Kapazität im Normalbetrieb."
    },
    {
      "id": "B",
      "text": "Die Kosten einer Verteilung auf mehrere AZs mit der Fähigkeit vergleichen, nach Ausfall einer AZ die normale Auslastung zu bewältigen.",
      "explanation": "Auch bei mehreren AZs muss geprüft werden, ob die verbleibende Kapazität die normale Aggregation fortführen kann."
    },
    {
      "id": "C",
      "text": "Die Verfügbarkeitsanforderung ignorieren und die günstigste einzelne AZ wählen.",
      "explanation": "Wer die Anforderung zugunsten der Kosten ignoriert, erfüllt die nötige Kontinuität nicht."
    },
    {
      "id": "D",
      "text": "Unabhängig vom Zeitraum der hohen Auslastung dauerhaft die maximale Kapazität festlegen.",
      "explanation": "Eine dauerhaft auf den Spitzenwert festgelegte Kapazität bewertet den Zielkonflikt zwischen Auslastung und Kosten nicht."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "source": {
    "label": "AWS: Regionen und Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Auslastung, Ausfälle und Kosten getrennt vergleichen",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
