## fundamentals.cloud-concepts.checkpoint.regions-az.v1
- locale: de
- revision: 3
- correct: C
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: f30331b9372c00267b14a9183b1140ca7aa9dd0f16482cbdb4531f90f9f9e1ac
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: Region障害対策なら複数Regionも検討し、AZ冗長化だけで全障害範囲を覆えるとはしない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.regions-az.v1",
  "sectionId": "regions-az",
  "objectiveId": "cloud-3",
  "prompt": "Ein Betreiber einer Bestellseite überarbeitet die Platzierung, damit auch bei Ausfall aller EC2-Instanzen in derselben Availability Zone (AZ) EC2-Instanzen für die Verarbeitung an einem anderen Ort verbleiben. Wählen Sie eine Konfiguration, die EC2 von diesem AZ-Ausfallbereich trennt.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "EC2-Instanzen für dieselbe Verarbeitung in einer anderen AZ derselben Region platzieren.",
      "explanation": "Eine Verarbeitung in einer anderen AZ schützt davor, bei Ausfall einer AZ alle Verarbeitungsinstanzen zu verlieren. Für den Weiterbetrieb sind außerdem Kommunikationswege, Abhängigkeiten und die verbleibende Kapazität zu prüfen."
    },
    {
      "id": "A",
      "text": "Weitere Instanzen in derselben AZ hinzufügen.",
      "explanation": "Mehr Instanzen beseitigen den gemeinsamen Ausfallbereich derselben AZ nicht."
    },
    {
      "id": "B",
      "text": "Die CPU-Größe derselben Instanz erhöhen.",
      "explanation": "Eine Kapazitätsänderung trennt nicht von einem AZ-Ausfall."
    },
    {
      "id": "D",
      "text": "Die Platzierung unverändert lassen und nur die in der Verwaltung angezeigten Namen ändern.",
      "explanation": "Neue Namen ändern die AZ der EC2-Instanzen nicht."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS: Regionen und Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Fehlerdomänen mit Regionen und AZs trennen",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
