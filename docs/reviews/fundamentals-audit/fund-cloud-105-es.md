## fund-cloud-105
- locale: es
- revision: 3
- correct: C
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: 35f29efe05de5db90aa20862dc9ee877e1e02ec3bb6eceec4f053acbb1a11f12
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "El usuario planifica la actualización y comprueba el funcionamiento.",
      "explanation": "El sistema operativo invitado es responsabilidad del usuario."
    },
    {
      "id": "B",
      "text": "Las medidas de seguridad de las instalaciones físicas y la actualización del sistema operativo invitado pertenecen a capas distintas.",
      "explanation": "AWS gestiona la infraestructura física y el usuario gestiona el sistema operativo invitado."
    },
    {
      "id": "C",
      "text": "Como EC2 se ejecuta en AWS, se puede dejar que AWS actualice el sistema operativo invitado.",
      "explanation": "La organización que utiliza EC2 debe planificar y aplicar las actualizaciones de seguridad del sistema operativo invitado."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cloud-105",
  "objectiveId": "cloud-2",
  "prompt": "El responsable de operaciones de una aplicación empresarial decide que el sistema operativo invitado de una EC2 que administra necesita una actualización de seguridad. Elija la afirmación incorrecta al realizar la actualización según la responsabilidad compartida con AWS.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Modelo de responsabilidad compartida",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Actualización del sistema operativo de EC2",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
