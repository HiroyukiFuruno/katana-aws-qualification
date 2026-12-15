## fundamentals.core-services.checkpoint.compute.v1
- locale: de
- revision: 2
- correct: D
- asset SHA: e2c2e3af9bc1704e275fd46655d8baede427b36a9f6a5f6c82d428bf093bc892
- question SHA: 616b28b1c2bd2c5e7b50f86c5f93ef61ecb7411a12dc714f0c438107793bf4c8
- source URLs: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display sources: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html=>https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 長時間処理またはOSの詳細管理が必要ならLambda前提は変わり、EC2等を比較する。短時間かつS3到着イベント・OS管理不要の条件ではDが成立する。
- locale reading judgement: de は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.compute.v1",
  "sectionId": "compute",
  "objectiveId": "compute",
  "prompt": "Ein Entwickler muss eine kurze Transformation nur dann ausführen, wenn eine Datei in S3 eintrifft. Wählen Sie eine Möglichkeit, sie auszuführen, ohne dass das Team das Betriebssystem verwalten muss.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "Lambda als Reaktion auf ein S3-Ereignis ausführen",
      "explanation": "Dies ermöglicht ereignisgesteuerte Verarbeitung, ohne ein Serverbetriebssystem zu verwalten."
    },
    {
      "id": "A",
      "text": "Sich manuell bei EC2 anmelden und sie ausführen",
      "explanation": "Der manuelle Betrieb des Betriebssystems erfüllt die Anforderungen nicht."
    },
    {
      "id": "B",
      "text": "S3 als Ausführungsumgebung verwenden",
      "explanation": "S3 ist ein Speicherdienst."
    },
    {
      "id": "C",
      "text": "Befehle in DynamoDB speichern",
      "explanation": "DynamoDB ist keine Umgebung zur Befehlsausführung."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS Lambda mit Amazon S3",
    "url": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Compute: Wer verwaltet die Ausführungsumgebung?",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
