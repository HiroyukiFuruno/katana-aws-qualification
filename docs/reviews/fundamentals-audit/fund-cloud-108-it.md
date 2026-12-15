## fund-cloud-108
- locale: it
- revision: 3
- correct: A,B
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 5330b9035ca56e40aab3b35501eeab0dfa764d3d7b1895a7ff7a1c599572b215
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "L'altro server può talvolta far fronte al guasto di un server.",
      "explanation": "In caso di guasto di un singolo server, un altro server nella stessa AZ può rimanere disponibile."
    },
    {
      "id": "B",
      "text": "Se si guasta l'intera AZ, entrambe le istanze possono essere interessate.",
      "explanation": "Entrambe condividono il perimetro di guasto comune della stessa AZ."
    },
    {
      "id": "C",
      "text": "Avere due istanze elimina sempre l'effetto di un guasto della AZ.",
      "explanation": "Aumentare il numero di istanze non elimina il perimetro di guasto dell'intera AZ."
    },
    {
      "id": "D",
      "text": "Aggiungere una AZ replica automaticamente i dati in un'altra Regione.",
      "explanation": "Distribuire le risorse tra AZ e replicare i dati tra Regioni sono configurazioni separate."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-108",
  "objectiveId": "cloud-3",
  "prompt": "Il responsabile di un sito di ordini posiziona due istanze EC2 con lo stesso ruolo nella stessa Availability Zone (AZ). Scegli due affermazioni corrette confrontando il guasto di una sola istanza EC2 con il guasto dell'intera AZ.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regioni e zone di disponibilità",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Ambito comune del guasto",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
