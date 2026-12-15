## fund-cloud-110
- locale: it
- revision: 3
- correct: A
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 9c7a083325caf05def39381a85146986d51e4ffacc19a8c6e30787e617a11616
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/reliability.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 信頼性目標を変えても、failure recovery設計と可用性/運用手順を明示する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Se il sito per gli ordini si interrompe, quali utenti e attività aziendali subiranno un impatto, in quale misura e per quanti minuti o ore è possibile tollerare l’interruzione?",
      "explanation": "L’impatto sull’attività aziendale e il tempo di interruzione accettabile diventano requisiti di continuità."
    },
    {
      "id": "B",
      "text": "Indipendentemente dall’obiettivo, è necessario massimizzare il numero di risorse di calcolo?",
      "explanation": "Il numero di risorse da solo non consente di determinare la capacità di elaborazione necessaria né l’entità di un guasto."
    },
    {
      "id": "C",
      "text": "Poiché si utilizza il cloud, non è necessario verificare l’impatto dell’interruzione sull’attività aziendale né il tempo di interruzione accettabile?",
      "explanation": "Anche nel cloud è necessario verificare l’impatto sull’attività aziendale e il tempo di interruzione accettabile."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-110",
  "objectiveId": "cloud-4",
  "prompt": "Il team operativo sta rivedendo l’architettura del sistema in previsione di un’interruzione del sito per gli ordini. Prima di confrontare le opzioni, seleziona una domanda da porre al reparto aziendale.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Pilastro dell’affidabilità",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Valutazione della disponibilità",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
