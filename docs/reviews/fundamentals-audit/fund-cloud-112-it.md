## fund-cloud-112
- locale: it
- revision: 4
- correct: B,C
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 39308199bfff2544817cd183b676bfb55bfb904d6e5c0ed40106bb7cc368d57f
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
- condition-change: 条件変更: workloadを変えても、障害検知・復旧・複数AZの設計を信頼性柱の観点で比較する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Considerare separatamente la risposta di capacità al picco di ordini e la risposta di disponibilità al guasto della AZ-a.",
      "explanation": "Capacità e perimetri di guasto sono obiettivi diversi."
    },
    {
      "id": "B",
      "text": "Se si aumenta la capacità di calcolo, lasciare tutte le risorse nella AZ-a permette comunque di continuare ad accettare ordini durante il suo arresto.",
      "explanation": "Aumentare le risorse nella stessa AZ non lascia capacità di calcolo utilizzabile mentre quella AZ è arrestata."
    },
    {
      "id": "C",
      "text": "Dopo aver distribuito le risorse su più AZ, non è necessario considerare l'ulteriore carico operativo o costo.",
      "explanation": "È necessario confrontare anche risorse, carico operativo e costi aggiuntivi delle più AZ."
    },
    {
      "id": "D",
      "text": "Per ogni configurazione, verificare il rischio di capacità insufficiente e le condizioni per accettare ordini quando la AZ-a si arresta.",
      "explanation": "Valutare separatamente il picco di carico e il guasto di una AZ permette di confrontare per quanto ogni configurazione possa continuare ad accettare ordini."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-cloud-112",
  "objectiveId": "cloud-4",
  "prompt": "Un team operativo sta valutando una configurazione che gestisca un picco di ordini durante una vendita e continui ad accettare ordini anche se la AZ-a si arresta. Scegli due affermazioni errate nel valutare questo requisito.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Pilastro dell’affidabilità",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html"
  },
  "title": "Distinguere il carico dai guasti",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
