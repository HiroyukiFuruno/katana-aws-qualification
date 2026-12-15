## fund-cloud-111
- locale: it
- revision: 4
- correct: A,B
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 4ec2b32e9aa5648b0e88d0758e23ce7c98b5540a0dd28cf444f44cc49b448966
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
- condition-change: 条件変更: data locality/法規制を変えてもRegion選定とAZ冗長化を別の要件として評価する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Nel piano A, tutte e tre le istanze nella AZ A non possono più elaborare richieste.",
      "explanation": "Tutte e tre le istanze sono nella AZ A che si è arrestata."
    },
    {
      "id": "B",
      "text": "Nel piano B, l'istanza nella AZ B rimane. Verificare se l'unica istanza rimasta può gestire il volume di ordini richiesto.",
      "explanation": "Il solo numero di istanze rimaste non basta a determinare se la capacità di elaborazione richiesta è soddisfatta."
    },
    {
      "id": "C",
      "text": "Il piano A ha più istanze, quindi almeno una rimane.",
      "explanation": "Quando si arresta la stessa AZ, tutte e tre le istanze sono interessate."
    },
    {
      "id": "D",
      "text": "Poiché nel piano B rimane un'istanza, non è necessario verificare il carico richiesto.",
      "explanation": "Una sola istanza rimasta non garantisce una capacità di elaborazione sufficiente."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-111",
  "objectiveId": "cloud-4",
  "prompt": "Il responsabile della ricezione degli ordini posiziona istanze EC2 con le stesse prestazioni e lo stesso ruolo di elaborazione: nel piano A tre istanze nella AZ A, nel piano B una istanza ciascuna nella AZ A e nella AZ B. La AZ A si arresta mentre la AZ B resta operativa. Scegli due affermazioni corrette sulle risorse di calcolo rimaste subito dopo l'arresto e sulle verifiche necessarie per continuare ad accettare ordini.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regioni e zone di disponibilità",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Confronto tra numero di istanze e distribuzione",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
