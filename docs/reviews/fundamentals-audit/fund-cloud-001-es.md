## fund-cloud-001
- locale: es
- revision: 4
- correct: B
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: 3bbcb9760467a453392339f4778f38e8b0f241cd7d8f8e9c35b9f19ce542ce59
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "El alcance de publicación de los datos configurado por el usuario.",
      "explanation": "El alcance de publicación de los datos lo configura el usuario."
    },
    {
      "id": "B",
      "text": "La seguridad física de las instalaciones de AWS.",
      "explanation": "Es responsabilidad de AWS gestionar la infraestructura física."
    },
    {
      "id": "C",
      "text": "La actualización del sistema operativo invitado de EC2 instalado por el usuario.",
      "explanation": "El sistema operativo invitado de EC2 lo gestiona el usuario."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-001",
  "objectiveId": "cloud-2",
  "prompt": "Un equipo que opera su aplicación empresarial en EC2 confirma quién se encarga de responder a fallos y del mantenimiento. En la responsabilidad compartida con AWS, elija una responsabilidad de AWS.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Responsabilidad compartida",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
