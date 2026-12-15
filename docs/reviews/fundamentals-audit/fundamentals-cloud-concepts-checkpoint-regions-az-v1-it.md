## fundamentals.cloud-concepts.checkpoint.regions-az.v1
- locale: it
- revision: 3
- correct: C
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: cbad8c0db20feafbdac45c3199d318dab0b881114034fdb9d6ae653219b6e57e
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.regions-az.v1",
  "sectionId": "regions-az",
  "objectiveId": "cloud-3",
  "prompt": "Il responsabile operativo di un sito di ordini sta rivedendo il posizionamento in modo che, anche se tutte le istanze EC2 nella stessa Availability Zone (AZ) si arrestano, rimangano istanze EC2 di elaborazione in un'altra posizione. Scegli una configurazione che separi le istanze EC2 dal perimetro di guasto di questa AZ.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "C",
      "text": "Posizionare in un'altra AZ della stessa Regione istanze EC2 in grado di eseguire la stessa elaborazione.",
      "explanation": "Collocare l'elaborazione in un'altra AZ aiuta a evitare la perdita di tutte le istanze EC2 quando una AZ si arresta. Per mantenere operativo il sito, verificare anche percorsi di comunicazione, dipendenze e capacità rimanente."
    },
    {
      "id": "A",
      "text": "Aggiungere altre istanze nella stessa AZ.",
      "explanation": "Aggiungere istanze non elimina il perimetro di guasto condiviso della stessa AZ."
    },
    {
      "id": "B",
      "text": "Aumentare la dimensione della CPU della stessa istanza.",
      "explanation": "Cambiare la capacità non separa le istanze da un guasto della AZ."
    },
    {
      "id": "D",
      "text": "Lasciare invariato il posizionamento EC2 e cambiare solo i nomi mostrati nella console di gestione.",
      "explanation": "Cambiare i nomi di gestione non cambia la AZ in cui sono posizionate le istanze EC2."
    }
  ],
  "correct": [
    "C"
  ],
  "source": {
    "label": "AWS: Regioni e zone di disponibilità",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Separare i domini di guasto con Regioni e AZ",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
