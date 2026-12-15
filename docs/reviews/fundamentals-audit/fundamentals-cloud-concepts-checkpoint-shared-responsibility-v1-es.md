## fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1
- locale: es
- revision: 3
- correct: B
- asset SHA: 9bdbe46be8f4f9f23743f2c3e3f0dbc2612ab96f0fb0e51f04c53281de7006bb
- question SHA: b880230ed24bd103d6fb9eac3af0bc9389c335a56721f557aa0ceb7d457a3128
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
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
  "sectionId": "shared-responsibility",
  "objectiveId": "cloud-2",
  "prompt": "El responsable de operaciones de una aplicación interna encuentra una vulnerabilidad en una biblioteca de dependencias de una aplicación instalada por su organización en EC2. Teniendo en cuenta la responsabilidad compartida con AWS, elija una acción adecuada para el responsable.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "Planificar internamente la actualización de la biblioteca y comprobar el funcionamiento de la aplicación después de actualizarla.",
      "explanation": "Las aplicaciones y sus bibliotecas de dependencias instaladas por el usuario de EC2 son actualizadas por ese usuario."
    },
    {
      "id": "A",
      "text": "Esperar hasta que AWS actualice la biblioteca de dependencias de la aplicación.",
      "explanation": "La responsabilidad de mantener las bibliotecas de dependencias no se transfiere automáticamente a AWS."
    },
    {
      "id": "C",
      "text": "No asignar a nadie la actualización porque la responsabilidad es compartida.",
      "explanation": "La responsabilidad compartida no significa dejar ambiguo quién realiza la tarea."
    },
    {
      "id": "D",
      "text": "Solicitar al centro de datos físico que aplique un parche a la aplicación.",
      "explanation": "La protección de las instalaciones físicas y la actualización de la aplicación en EC2 son capas distintas."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS: Modelo de responsabilidad compartida",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Lo que administra AWS y lo que usted debe proteger",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
