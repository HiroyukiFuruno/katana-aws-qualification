## fund-cloud-103
- locale: it
- revision: 3
- correct: A,B
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 99d6645450c874425b7b397c4e44c8f8946f60fb6f860e9f4073022a67936e82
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Misurare l'utilizzo normale e partire da una configurazione che possa aumentare fino alla capacità necessaria prima della fine del mese.",
      "explanation": "Determinare la capacità normale tramite misurazioni e rendere possibile aumentare il numero di istanze per la fine del mese."
    },
    {
      "id": "B",
      "text": "Ridurre le risorse di calcolo aggiuntive dopo la fine dell'aggregazione.",
      "explanation": "Questo riduce l'esecuzione non necessaria nei periodi di basso carico."
    },
    {
      "id": "C",
      "text": "Eseguire sempre tutte le risorse alla quantità massima.",
      "explanation": "Mantenere sempre la quantità massima non riflette nei costi la variazione del carico."
    },
    {
      "id": "D",
      "text": "Non verificare le condizioni né i limiti dell'adattamento automatico.",
      "explanation": "Anche l'automazione richiede la verifica delle proprie condizioni e dei propri limiti."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-103",
  "objectiveId": "cloud-1",
  "prompt": "Il team operativo di un sistema di ordini sta rivedendo le risorse di calcolo perché l'aggregazione degli ordini aumenta solo a fine mese. Scegli due metodi per garantire la capacità di elaborazione di fine mese senza eseguire risorse di calcolo in eccesso nei periodi normali.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Carico che aumenta solo alla fine del mese",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
