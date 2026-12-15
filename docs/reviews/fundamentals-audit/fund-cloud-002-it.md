## fund-cloud-002
- locale: it
- revision: 4
- correct: B
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 80935e9c04d63ef7231cc3d4d2e4a4e495dd0329b7f8eb906dd00c74c2cff843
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
- condition-change: 条件変更: Regionを変えてもAZはRegion内の独立した場所であり、単一AZ障害対策とRegion選択を分ける。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Una AZ è una posizione indipendente all'interno di una Regione, utilizzabile per separare gli effetti di un guasto.",
      "explanation": "Anche nella stessa Regione, posizionare le risorse in AZ diverse può separare gli effetti di un guasto di una singola AZ."
    },
    {
      "id": "B",
      "text": "Una AZ è un'unità geografica che riunisce più Regioni.",
      "explanation": "Una AZ appartiene a una sola Regione."
    },
    {
      "id": "C",
      "text": "Una Regione è un'unità geografica in cui vengono posizionate le risorse AWS.",
      "explanation": "Il progettista sceglie una Regione in base ai requisiti geografici e poi valuta il posizionamento nelle sue AZ."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-002",
  "objectiveId": "cloud-3",
  "prompt": "Un progettista che sta valutando il posizionamento di EC2 sta verificando la relazione tra Regioni AWS e Availability Zone (AZ). Scegli una descrizione errata di questa relazione.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Regioni e zone di disponibilità",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Regioni e AZ",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
