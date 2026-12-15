## fundamentals.core-services.checkpoint.storage.v1
- locale: es
- revision: 2
- correct: A
- asset SHA: 6aa1debc71b66b196076fe0a71c398bb1b72cec2ca816cd777e63744a4405312
- question SHA: f26b3462b4721ffe6726fba0c388982e0d6a247f2ffb70de6fb608653db1f333
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: OSディスクとして接続・低レベルブロックI/Oが必要ならEBSを比較する。キーで共有し永続オブジェクトとして読む条件ではAが成立する。
- locale reading judgement: es は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.storage.v1",
  "sectionId": "storage",
  "objectiveId": "storage",
  "prompt": "Un desarrollador necesita que varios procesos lean la misma imagen mediante una clave correspondiente al nombre del archivo. No es necesario conectarla como disco del sistema operativo. Elija un destino de almacenamiento que cumpla los requisitos.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Almacenarla como un objeto de S3",
      "explanation": "La imagen compartida se puede manejar mediante una clave."
    },
    {
      "id": "B",
      "text": "Copiarla al EBS de cada instancia de EC2",
      "explanation": "Será necesario administrar las copias individuales."
    },
    {
      "id": "C",
      "text": "Almacenarla únicamente en el almacenamiento temporal de Lambda",
      "explanation": "No es un destino de almacenamiento compartido persistente."
    },
    {
      "id": "D",
      "text": "Dividirla y almacenarla siempre en RDS",
      "explanation": "No es obligatorio usar una base de datos relacional para almacenar imágenes."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Guía del usuario de Amazon S3",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Almacenamiento: objeto o disco conectado",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
