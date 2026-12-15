## fund-cloud-106
- locale: es
- revision: 3
- correct: C,D
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: accd53a67e7cdcf650b5597dc1dccf3fc02f7c1f1932a07653ebce99863ee7e3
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "El alcance administrado por el cliente varía según los servicios utilizados.",
      "explanation": "Las capas administradas por AWS y las administradas por el cliente difieren según el servicio."
    },
    {
      "id": "B",
      "text": "El cliente debe comprobar quién puede acceder a los datos almacenados en S3.",
      "explanation": "Los permisos de los datos son responsabilidad del cliente."
    },
    {
      "id": "C",
      "text": "Si se utiliza un servicio administrado, el cliente ya no necesita realizar ninguna configuración de seguridad.",
      "explanation": "La responsabilidad de los datos y los permisos de acceso sigue siendo del cliente."
    },
    {
      "id": "D",
      "text": "AWS es responsable tanto de actualizar el sistema operativo invitado de EC2 como de gestionar el acceso a las instalaciones de AWS.",
      "explanation": "El cliente es responsable del sistema operativo invitado de EC2, mientras que AWS es responsable de la seguridad de las instalaciones físicas."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-106",
  "objectiveId": "cloud-2",
  "prompt": "Un equipo que utiliza datos almacenados en S3 y una aplicación ejecutada en EC2 está revisando las responsabilidades respectivas de AWS y del cliente. En relación con el modelo de responsabilidad compartida, seleccione las dos afirmaciones incorrectas.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Modelo de responsabilidad compartida",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Responsabilidades que permanecen incluso con los servicios administrados",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
