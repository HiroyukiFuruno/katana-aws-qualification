## fund-cloud-109
- locale: de
- revision: 3
- correct: C,D
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: a2f1ca3e68da79d29f2d44b11af043dcfb67c451ef2b28852ceb04358d8ebc72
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
- condition-change: 条件変更: 障害範囲をAZからRegionへ変えても、AZ冗長化だけではRegion障害を解決しない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Prüfen, ob die Kommunikation nach dem Ausfall von AZ-a auf das in AZ-b verbleibende Verarbeitungsziel umgeschaltet werden kann.",
      "explanation": "Es reicht nicht aus, das Verarbeitungsziel lediglich verfügbar zu lassen; nach dem Ausfall von AZ-a ist ein Kommunikationspfad erforderlich, der das Verarbeitungsziel in AZ-b erreichen kann."
    },
    {
      "id": "B",
      "text": "Auch nach dem Ausfall von AZ-a prüfen, ob das verbleibende Verarbeitungsziel den erforderlichen Datenspeicher erreichen kann.",
      "explanation": "Wenn der benötigte Datenspeicher nicht verfügbar ist, kann die Verarbeitung nicht fortgesetzt werden."
    },
    {
      "id": "C",
      "text": "Da die Verarbeitung auf zwei AZs verteilt wurde, wird die Verarbeitungskapazität der in AZ-b verbleibenden Ressourcen nicht überprüft.",
      "explanation": "Auch wenn Ressourcen in AZ-b verbleiben, muss überprüft werden, ob sie das erforderliche Verarbeitungsvolumen bewältigen können."
    },
    {
      "id": "D",
      "text": "Da die Verarbeitung auf mehrere AZs verteilt wurde, ist auch die Datenreplikation in eine andere Region abgeschlossen.",
      "explanation": "Die Bereitstellung von Ressourcen in mehreren AZs bedeutet nicht, dass die Datenreplikation in eine andere Region abgeschlossen ist."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-109",
  "objectiveId": "cloud-3",
  "prompt": "Das Betriebsteam prüft, ob der Service fortgesetzt werden kann, nachdem die Auftragsverarbeitung auf AZ-a und AZ-b verteilt wurde und AZ-a ausfällt. Wählen Sie zwei falsche Beurteilungen aus.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Regionen und Availability Zones",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Überprüfung nach der Verteilung",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
