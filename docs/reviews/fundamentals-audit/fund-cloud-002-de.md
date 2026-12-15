## fund-cloud-002
- locale: de
- revision: 4
- correct: B
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: d8692e7473a548e3470738b8865423a0a781c3c3e77e000ece4f3cfaa9deb0fc
- source URLs: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display sources: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html=>https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: Regionを変えてもAZはRegion内の独立した場所であり、単一AZ障害対策とRegion選択を分ける。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Eine AZ ist ein unabhängiger Ort innerhalb einer Region, mit dem sich die Auswirkungen eines Ausfalls trennen lassen.",
      "explanation": "Auch innerhalb derselben Region können verschiedene AZs die Auswirkungen eines Ausfalls einer einzelnen AZ trennen."
    },
    {
      "id": "B",
      "text": "Eine AZ ist eine geografische Einheit, die mehrere Regionen zusammenfasst.",
      "explanation": "Eine AZ gehört zu genau einer Region."
    },
    {
      "id": "C",
      "text": "Eine Region ist eine geografische Einheit, in der AWS-Ressourcen platziert werden.",
      "explanation": "Die Region wird nach geografischen Anforderungen gewählt; anschließend wird die Platzierung in ihren AZs geplant."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-002",
  "objectiveId": "cloud-3",
  "prompt": "Ein Designer prüft bei der Planung der EC2-Platzierung die Beziehung zwischen AWS-Regionen und Availability Zones (AZs). Wählen Sie eine falsche Beschreibung dieser Beziehung.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Regionen und Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Regionen und AZs",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
