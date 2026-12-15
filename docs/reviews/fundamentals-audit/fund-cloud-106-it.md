## fund-cloud-106
- locale: it
- revision: 3
- correct: C,D
- asset SHA: f4e9527ef391492689ae2cf04026e78ae6642d1bbec62b43b4d14a9fef0ba695
- question SHA: 43af81b66a2f40e32b64b58b2fa2aa701c77d218846d18b8d53744250a0b249c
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
- condition-change: 条件変更: S3等へ変えても暗号化設定/アクセス権など利用者設定責任は残る。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "L’ambito gestito dal cliente varia in base ai servizi utilizzati.",
      "explanation": "I livelli gestiti da AWS e quelli gestiti dal cliente differiscono a seconda del servizio."
    },
    {
      "id": "B",
      "text": "Il cliente deve verificare chi può accedere ai dati archiviati in S3.",
      "explanation": "Le autorizzazioni relative ai dati sono responsabilità del cliente."
    },
    {
      "id": "C",
      "text": "Con un servizio gestito, il cliente non deve più configurare alcuna impostazione di sicurezza.",
      "explanation": "La responsabilità dei dati e delle autorizzazioni di accesso rimane del cliente."
    },
    {
      "id": "D",
      "text": "AWS è responsabile sia dell’aggiornamento del sistema operativo guest di EC2 sia della gestione degli accessi alle strutture AWS.",
      "explanation": "Il cliente è responsabile del sistema operativo guest di EC2, mentre AWS è responsabile della sicurezza delle strutture fisiche."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-106",
  "objectiveId": "cloud-2",
  "prompt": "Un team che utilizza dati archiviati in S3 e un’applicazione eseguita su EC2 sta verificando le rispettive responsabilità di AWS e del cliente. In merito al modello di responsabilità condivisa, seleziona le due affermazioni errate.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Modello di responsabilità condivisa",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Responsabilità che rimangono anche con i servizi gestiti",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
