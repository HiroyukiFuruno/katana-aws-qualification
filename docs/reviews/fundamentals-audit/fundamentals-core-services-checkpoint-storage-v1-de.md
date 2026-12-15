## fundamentals.core-services.checkpoint.storage.v1
- locale: de
- revision: 2
- correct: A
- asset SHA: e2c2e3af9bc1704e275fd46655d8baede427b36a9f6a5f6c82d428bf093bc892
- question SHA: 89cdfff9a64a2f38b66da17d2569b607a969eb23c097d90021a6d5fb0f086518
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
- locale reading judgement: de は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.storage.v1",
  "sectionId": "storage",
  "objectiveId": "storage",
  "prompt": "Ein Entwickler muss mehreren Prozessen ermöglichen, dasselbe Bild über einen dem Dateinamen entsprechenden Schlüssel zu lesen. Es muss nicht als Betriebssystemdatenträger verbunden werden. Wählen Sie ein Speicherziel, das die Anforderungen erfüllt.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Als S3-Objekt speichern",
      "explanation": "Das gemeinsam genutzte Bild kann über einen Schlüssel verarbeitet werden."
    },
    {
      "id": "B",
      "text": "Auf die EBS-Volumes jeder EC2-Instanz kopieren",
      "explanation": "Die einzelnen Kopien müssen verwaltet werden."
    },
    {
      "id": "C",
      "text": "Nur im temporären Speicher von Lambda speichern",
      "explanation": "Dies ist kein dauerhafter gemeinsamer Speicherort."
    },
    {
      "id": "D",
      "text": "Immer aufteilen und in RDS speichern",
      "explanation": "Eine relationale Datenbank ist für die Bildspeicherung nicht erforderlich."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Amazon-S3-Benutzerhandbuch",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Speicher: Objekt oder verbundener Datenträger",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
