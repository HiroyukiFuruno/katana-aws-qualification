## fund-cloud-105
- locale: it
- revision: 3
- correct: C
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: f3553158b6339fd2362312c4493ef63ec50b609316cd0e242f098559335ec6b9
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
- condition-change: 条件変更: EC2から別計算サービスへ変えても、OS等の管理範囲はサービスに応じて再確認し、全責任移転とはしない。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "L'utente pianifica l'aggiornamento e verifica il funzionamento dell'applicazione.",
      "explanation": "Il sistema operativo guest è gestito dall'utente."
    },
    {
      "id": "B",
      "text": "Le misure di sicurezza delle strutture fisiche e gli aggiornamenti del sistema operativo guest appartengono a livelli di responsabilità diversi.",
      "explanation": "AWS gestisce l'infrastruttura fisica, mentre l'utente gestisce il sistema operativo guest."
    },
    {
      "id": "C",
      "text": "Poiché EC2 funziona su AWS, è accettabile lasciare ad AWS gli aggiornamenti del sistema operativo guest.",
      "explanation": "L'organizzazione che usa EC2 deve pianificare e applicare gli aggiornamenti di sicurezza del sistema operativo guest."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cloud-105",
  "objectiveId": "cloud-2",
  "prompt": "Un responsabile applicativo decide che il sistema operativo guest di un'istanza EC2 gestita dall'organizzazione necessita di un aggiornamento di sicurezza. Scegli una valutazione errata sul procedere con l'aggiornamento secondo il modello di responsabilità condivisa con AWS.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Modello di responsabilità condivisa",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Aggiornamento del sistema operativo di EC2",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
