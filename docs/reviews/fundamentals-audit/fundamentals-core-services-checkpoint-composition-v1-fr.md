## fundamentals.core-services.checkpoint.composition.v1
- locale: fr
- revision: 2
- correct: B,C
- asset SHA: dafff7e0dbcfdf4ea32dd87d96c770641bf12a45420b51eba6e28b35738dffb7
- question SHA: fb00d4af95f41f451ac633b8ffe98038866dd30d03fe780eb7fea5987beab949
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 画像変換が必要なら計算サービスを別責務で追加し、注文がリレーショナル結合中心ならRDSを比較する。画像保存をS3、検索をDB要件比較へ分ける条件ではB/Cが成立する。
- locale reading judgement: fr は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.composition.v1",
  "sectionId": "composition",
  "objectiveId": "composition",
  "prompt": "Une équipe de développement e-commerce conçoit des fonctions permettant de stocker et de transformer des images de produits, ainsi que de rechercher des commandes. Choisissez deux répartitions appropriées des responsabilités pour le stockage des images et la recherche de commandes, respectivement.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "B",
      "text": "Attribuer le stockage des images à des objets S3",
      "explanation": "Les images peuvent être stockées et récupérées par clé."
    },
    {
      "id": "C",
      "text": "Comparer la recherche de commandes aux exigences de RDS ou de DynamoDB",
      "explanation": "Utiliser les caractéristiques de la recherche comme critère de sélection de la base de données."
    },
    {
      "id": "A",
      "text": "Regrouper toutes les exigences dans des fichiers gérés manuellement sur EBS",
      "explanation": "Cela ignore la différence entre les formats de stockage et les requêtes."
    },
    {
      "id": "D",
      "text": "Effectuer la transformation des images uniquement avec la fonctionnalité de recherche de la base de données",
      "explanation": "La transformation relève du traitement informatique."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Combinaison : décomposer les exigences en responsabilités",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
