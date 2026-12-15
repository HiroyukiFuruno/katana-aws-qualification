## fund-cloud-109
- locale: it
- revision: 3
- correct: C,D
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 044f7258fdbfb7fc7ef8366ba99513cb7913de86bec0a4169c9cc6dbc30680a8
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Verificare se, dopo l’interruzione di AZ-a, è possibile trasferire le comunicazioni alla destinazione di elaborazione rimasta in AZ-b.",
      "explanation": "Non è sufficiente lasciare disponibile la destinazione di elaborazione; dopo l’interruzione di AZ-a è necessario un percorso di comunicazione che possa raggiungere la destinazione di elaborazione in AZ-b."
    },
    {
      "id": "B",
      "text": "Anche dopo l’interruzione di AZ-a, verificare se la destinazione di elaborazione rimasta può raggiungere l’archivio dati necessario.",
      "explanation": "Se l’archivio dati da cui dipende l’elaborazione non è disponibile, non è possibile continuare l’elaborazione."
    },
    {
      "id": "C",
      "text": "Poiché l’elaborazione è stata suddivisa tra due AZ, non è necessario verificare la capacità di elaborazione delle risorse rimaste in AZ-b.",
      "explanation": "Anche se rimangono risorse in AZ-b, è necessario verificare che possano gestire il volume di elaborazione richiesto."
    },
    {
      "id": "D",
      "text": "Poiché l’elaborazione è stata suddivisa tra più AZ, è stata completata anche la replica dei dati in un’altra Region.",
      "explanation": "La distribuzione di risorse in più AZ non significa che la replica dei dati in un’altra Region sia stata completata."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-109",
  "objectiveId": "cloud-3",
  "prompt": "Il team operativo verifica se il servizio può continuare dopo aver distribuito l’elaborazione degli ordini tra AZ-a e AZ-b, anche se AZ-a si interrompe. Seleziona due valutazioni errate.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "regions-az",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Regioni e zone di disponibilità",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Verifica dopo la distribuzione",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
