## fund-cloud-101
- locale: de
- revision: 2
- correct: A
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: 87797d1b108f1cf996eab8d2b39e89787de26e8fc639eb23f8251dae62e09847
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が一定でもelasticityではなく固定容量比較になるが、従量/需要変動ならcloud elasticityの利点が成立。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Bei Bedarf Rechenressourcen anfordern und die Kapazität entsprechend der Nutzung anpassen.",
      "explanation": "On-Demand-Ressourcen werden bei Bedarf genutzt und anhand der tatsächlichen Nutzung angepasst."
    },
    {
      "id": "B",
      "text": "Die voraussichtliche maximale Anzahl von Instanzen in einigen Jahren von Anfang an festlegen.",
      "explanation": "Eine feste Obergrenze lässt keine Anpassung anhand der Nutzung zu."
    },
    {
      "id": "C",
      "text": "Ohne Messung der Nutzung auf die größte Größe wechseln.",
      "explanation": "Ohne Messung lassen sich die erforderliche Leistung und unnötige Kosten nicht bestimmen."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-101",
  "objectiveId": "cloud-1",
  "prompt": "Das Buchhaltungsteam migriert eine interne Aggregationsaufgabe in die Cloud, deren Rechenbedarf nur am Monatsende steigt. Wählen Sie eine Option, die zu der Strategie passt, Rechenressourcen nur bei Bedarf zu nutzen und die Kapazität anhand der tatsächlichen Nutzung anzupassen.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "On-Demand-Nutzung",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
