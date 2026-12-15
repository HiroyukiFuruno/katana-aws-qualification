## fund-cloud-102
- locale: it
- revision: 3
- correct: B
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: f9ebe2908e024b2b4efe7b9be0fbd2ae52f0c06551fbfde82e08d23a974c389a
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 利用量を事前確定できる場合でもcapacity planningの意味は変わるが、cloudの可変支出との比較軸は維持。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Controllare i costi del disco e dei dati archiviati che sono stati mantenuti.",
      "explanation": "I costi delle risorse di archiviazione possono continuare anche dopo l'arresto delle risorse di calcolo."
    },
    {
      "id": "B",
      "text": "Poiché l'istanza è stata arrestata, anche il volume EBS mantenuto non comporterà costi.",
      "explanation": "Il costo dell'istanza EC2 on demand termina quando l'istanza viene arrestata, ma un volume EBS mantenuto continua a comportare costi."
    },
    {
      "id": "C",
      "text": "Separare i dati necessari per il riavvio dalle risorse non necessarie.",
      "explanation": "Confermare lo scopo della conservazione e organizzare i requisiti di costo e riavvio."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-102",
  "objectiveId": "cloud-1",
  "prompt": "Un operatore arresta un'istanza EC2 on demand usata per un'elaborazione batch notturna. Mantiene il volume EBS contenente i dati dei risultati per poter riavviare l'elaborazione in seguito. Scegli una valutazione errata sui costi dopo l'arresto e sulla gestione delle risorse per il riavvio.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Costi che rimangono dopo l’arresto",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
