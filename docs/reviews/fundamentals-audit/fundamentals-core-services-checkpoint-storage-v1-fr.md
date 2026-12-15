## fundamentals.core-services.checkpoint.storage.v1
- locale: fr
- revision: 2
- correct: A
- asset SHA: dafff7e0dbcfdf4ea32dd87d96c770641bf12a45420b51eba6e28b35738dffb7
- question SHA: 95e522202326a43052fa6afb69066233faa5c1c70b4533fd6134ae5c2c902f4e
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
- locale reading judgement: fr は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.storage.v1",
  "sectionId": "storage",
  "objectiveId": "storage",
  "prompt": "Un développeur doit permettre à plusieurs processus de lire la même image à l’aide d’une clé correspondant au nom du fichier. Il n’est pas nécessaire de la connecter comme disque du système d’exploitation. Choisissez une destination de stockage qui répond aux exigences.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "La stocker en tant qu’objet S3",
      "explanation": "L’image partagée peut être gérée à l’aide d’une clé."
    },
    {
      "id": "B",
      "text": "La copier vers l’EBS de chaque instance EC2",
      "explanation": "Il faudra gérer des copies individuelles."
    },
    {
      "id": "C",
      "text": "La stocker uniquement dans le stockage temporaire de Lambda",
      "explanation": "Il ne s’agit pas d’une destination de stockage partagé persistante."
    },
    {
      "id": "D",
      "text": "Toujours la diviser et la stocker dans RDS",
      "explanation": "Une base de données relationnelle n’est pas obligatoire pour stocker des images."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Guide de l’utilisateur Amazon S3",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Stockage : objet ou disque connecté",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
