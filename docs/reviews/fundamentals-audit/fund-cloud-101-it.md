## fund-cloud-101
- locale: it
- revision: 2
- correct: A
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: acfa256749b46e5d2fe9b36d6e28d34ee426d83affce9f786a6cd7cf9292a419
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Richiedere risorse di calcolo quando necessario e adeguare la capacità in base all’utilizzo.",
      "explanation": "Le risorse on demand vengono utilizzate quando necessario e adeguate in base all’utilizzo effettivo."
    },
    {
      "id": "B",
      "text": "Fissare fin dall’inizio il numero massimo di istanze previsto tra alcuni anni.",
      "explanation": "Fissare il massimo non consente di adeguare la capacità in base all’utilizzo."
    },
    {
      "id": "C",
      "text": "Passare alla dimensione massima senza misurare l’utilizzo.",
      "explanation": "Senza misurazioni, non è possibile determinare le prestazioni necessarie e i costi superflui."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-101",
  "objectiveId": "cloud-1",
  "prompt": "Il team contabile sta trasferendo nel cloud un’attività interna di aggregazione la cui richiesta di calcolo aumenta solo alla fine del mese. Scegli una soluzione conforme alla politica di utilizzare le risorse di calcolo solo quando necessario e di adeguare la capacità in base all’utilizzo effettivo.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Utilizzo on demand",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
