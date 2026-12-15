## fund-cloud-001
- locale: it
- revision: 4
- correct: B
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 18f64415105576c777f9baede8a35aeabee9c1a1e5217285374aa1be3b6f2b8d
- source URLs: https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display sources: https://aws.amazon.com/compliance/shared-responsibility-model/=>https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: managed serviceを変えても、AWS側の基盤責任と利用者側の設定/データ責任の境界を確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "L'esposizione pubblica dei dati configurata dall'utente.",
      "explanation": "L'utente configura l'esposizione pubblica dei dati."
    },
    {
      "id": "B",
      "text": "La gestione della sicurezza fisica delle strutture AWS.",
      "explanation": "È una responsabilità per l'infrastruttura fisica gestita da AWS."
    },
    {
      "id": "C",
      "text": "L'aggiornamento del sistema operativo guest EC2 installato dall'utente.",
      "explanation": "L'utente gestisce il sistema operativo guest EC2."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-001",
  "objectiveId": "cloud-2",
  "prompt": "Un team che esegue la propria applicazione aziendale su EC2 sta confermando chi gestisce la risposta agli incidenti e la manutenzione. Nel modello di responsabilità condivisa con AWS, scegli una responsabilità gestita da AWS.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Responsabilità condivisa",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
