## fund-cloud-111
- locale: de
- revision: 4
- correct: A,B
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: 3960a11b4f92652426a63f1308275ae12d179f337c9b2162349a3603f5fa380d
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
- condition-change: 条件変更: data locality/法規制を変えてもRegion選定とAZ冗長化を別の要件として評価する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "In Plan A können alle drei Instanzen in AZ A nicht mehr verarbeiten.",
      "explanation": "Alle drei Instanzen befinden sich in der ausgefallenen AZ A."
    },
    {
      "id": "B",
      "text": "In Plan B bleibt die eine Instanz in AZ B. Es ist zu prüfen, ob sie das erforderliche Bestellvolumen bewältigt.",
      "explanation": "Die Anzahl der verbleibenden Instanzen allein zeigt nicht, ob die erforderliche Verarbeitungskapazität ausreicht."
    },
    {
      "id": "C",
      "text": "Plan A hat mehr Instanzen, daher bleibt mindestens eine erhalten.",
      "explanation": "Beim Ausfall derselben AZ sind alle drei Instanzen betroffen."
    },
    {
      "id": "D",
      "text": "Da in Plan B eine Instanz bleibt, muss die erforderliche Auslastung nicht geprüft werden.",
      "explanation": "Eine verbleibende Instanz allein garantiert keine ausreichende Verarbeitungskapazität."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-111",
  "objectiveId": "cloud-4",
  "prompt": "Ein Betreiber des Bestelleingangs platziert EC2-Instanzen mit gleicher Leistung und Verarbeitung in Plan A mit drei Instanzen in AZ A und in Plan B mit je einer Instanz in AZ A und AZ B. AZ A fällt aus, AZ B ist normal. Wählen Sie zwei richtige Aussagen zu den unmittelbar verbleibenden Ressourcen und den Prüfungen für die Fortsetzung der Bestellannahme.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regionen und Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Vergleich von Instanzanzahl und Platzierung",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
