## fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1
- locale: it
- revision: 3
- correct: B
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 17499fff1e268c6ba0f117fbf7dbd3d2db30c80c77476f2667e007e3a36c812f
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: EC2/S3等サービスを変えても、AWS基盤と利用者設定・データの責任分担はサービスモデルに応じて確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
  "sectionId": "shared-responsibility",
  "objectiveId": "cloud-2",
  "prompt": "Il responsabile di un'applicazione interna trova una vulnerabilità in una libreria dipendente di un'applicazione installata dal proprio team su EC2. In base alla suddivisione delle responsabilità con AWS, scegli un'azione appropriata per il responsabile.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "Pianificare l'aggiornamento della libreria nell'organizzazione e verificare il funzionamento dell'applicazione dopo l'aggiornamento.",
      "explanation": "L'utente EC2 è responsabile delle applicazioni installate e delle relative librerie dipendenti, inclusi i loro aggiornamenti."
    },
    {
      "id": "A",
      "text": "Attendere che AWS aggiorni la libreria dipendente dell'applicazione.",
      "explanation": "La responsabilità della manutenzione di una libreria dipendente non passa automaticamente ad AWS."
    },
    {
      "id": "C",
      "text": "Poiché la responsabilità è condivisa, non assegnare a nessuno l'aggiornamento.",
      "explanation": "La responsabilità condivisa non significa lasciare indefinita la titolarità dell'attività."
    },
    {
      "id": "D",
      "text": "Chiedere al data center fisico di applicare una patch all'applicazione.",
      "explanation": "La protezione delle strutture fisiche e l'aggiornamento di un'applicazione su EC2 sono responsabilità di livelli diversi."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS: Modello di responsabilità condivisa",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Ciò che gestisce AWS e ciò che devi proteggere",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
