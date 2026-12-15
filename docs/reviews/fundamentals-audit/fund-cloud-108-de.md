## fund-cloud-108
- locale: de
- revision: 3
- correct: A,B
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: b2f71ae06558ca9eb61d77c7d01316dfc4dd434fe8d92c5598622778e693a580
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
- condition-change: 条件変更: AZ数を変えても高可用性設計は複数AZ配置と依存サービスの分散を確認する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Der andere Server kann einen Ausfall eines Servers möglicherweise abfangen.",
      "explanation": "Bei einem Ausfall eines einzelnen Servers kann ein anderer Server in derselben AZ verfügbar bleiben."
    },
    {
      "id": "B",
      "text": "Bei einem Ausfall der gesamten AZ können beide Instanzen betroffen sein.",
      "explanation": "Beide teilen den gemeinsamen Ausfallbereich derselben AZ."
    },
    {
      "id": "C",
      "text": "Zwei Instanzen beseitigen die Auswirkungen eines AZ-Ausfalls immer.",
      "explanation": "Mehr Instanzen beseitigen den Ausfallbereich der gesamten AZ nicht."
    },
    {
      "id": "D",
      "text": "Die Verteilung auf eine weitere AZ repliziert Daten automatisch in eine andere Region.",
      "explanation": "Die Verteilung auf AZs und die Datenreplikation zwischen Regionen sind getrennte Konfigurationen."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-108",
  "objectiveId": "cloud-3",
  "prompt": "Ein Betreiber einer Bestellseite platziert zwei EC2-Instanzen mit derselben Rolle in derselben Availability Zone (AZ). Wählen Sie zwei richtige Aussagen zum Vergleich eines Ausfalls einer EC2-Instanz mit dem Ausfall der gesamten AZ.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regionen und Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Gemeinsamer Fehlerbereich",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
