## fundamentals.cloud-concepts.checkpoint.on-demand.v1
- locale: it
- revision: 3
- correct: A
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 9e531c8a678d47dface387a550b653dd03e83cb0896db1d7be148b34b21a05c3
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html=>https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が長期間一定なら購入形態比較が必要だが、需要変動時の従量利用は初期費用を抑える選択肢になる。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.on-demand.v1",
  "sectionId": "on-demand",
  "objectiveId": "cloud-1",
  "prompt": "Il responsabile operativo di un sistema contabile esegue ogni giorno lo stesso numero di istanze EC2 on demand per coprire il picco di fine mese. In condizioni normali il carico di aggregazione degli ordini è ridotto, mentre a fine mese servono abbastanza istanze. Scegli un metodo per ridurre i costi basati sull'utilizzo continuando l'aggregazione.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Misurare il carico nei periodi normali e a fine mese, eseguire solo il numero di istanze necessario nei periodi normali e aumentarlo prima dell'aggregazione di fine mese.",
      "explanation": "Adeguare la capacità al carico di ciascun periodo riduce l'esecuzione non necessaria nei periodi normali e mantiene abbastanza istanze a fine mese."
    },
    {
      "id": "B",
      "text": "Eseguire anche nei periodi normali il numero di istanze necessario a fine mese.",
      "explanation": "Eseguire il numero di istanze di picco nei periodi normali comporta continuamente costi per istanze non necessarie."
    },
    {
      "id": "C",
      "text": "Senza misurare il carico, sostituire tutte le istanze EC2 con un tipo di istanza più grande.",
      "explanation": "Cambiare solo il tipo di istanza non valuta quante istanze o quale capacità servano nei periodi normali e a fine mese."
    },
    {
      "id": "D",
      "text": "Eseguire lo stesso numero di istanze nei periodi normali e di picco, supponendo che un utilizzo ridotto della CPU diminuisca i costi delle istanze.",
      "explanation": "I costi delle istanze EC2 on demand non diminuiscono solo perché l'utilizzo della CPU è basso."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS: Sei vantaggi del cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Eseguire il provisioning quando necessario e rivalutare la quantità richiesta",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
