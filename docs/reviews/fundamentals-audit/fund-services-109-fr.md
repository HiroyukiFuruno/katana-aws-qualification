## fund-services-109
- locale: fr
- revision: 3
- correct: A,E
- asset SHA: dafff7e0dbcfdf4ea32dd87d96c770641bf12a45420b51eba6e28b35738dffb7
- question SHA: 043eaf9f594ebfa814522a9b1baafd901d20e121d335d019c6f01123d0a1f3c8
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: OS常駐処理を要求するならS3単独は不適、到着イベントの短時間変換を外すならLambda選定は設問外。検索がキー中心ならDynamoDB、IAMは写真保存先ではなく認可に限定する。
- locale reading judgement: fr は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "Stocker les photos originales dans une stratégie IAM.",
      "explanation": "Une stratégie IAM définit les autorisations d’accès."
    },
    {
      "id": "B",
      "text": "Stocker les photos originales dans S3.",
      "explanation": "Les photos peuvent être stockées sous forme d’objets."
    },
    {
      "id": "C",
      "text": "Comparer une transformation Lambda déclenchée par un événement d’arrivée.",
      "explanation": "Cela convient à un traitement court piloté par les événements."
    },
    {
      "id": "D",
      "text": "Choisir la base de données en fonction des exigences de recherche des publications.",
      "explanation": "Comparer le mode de recherche et les exigences de cohérence."
    },
    {
      "id": "E",
      "text": "Exécuter un service résident du système d’exploitation en utilisant uniquement S3.",
      "explanation": "S3 n’est pas un environnement d’exécution de calcul."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-services-109",
  "objectiveId": "composition",
  "prompt": "L’équipe de développement d’une application de partage de photos stocke les photos publiées, crée des miniatures à leur réception et permet aux utilisateurs de rechercher leurs publications. Sélectionnez deux éléments incorrects concernant la répartition du traitement dans AWS.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Présentation des services de stockage AWS",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
  },
  "title": "Combinaison : décomposer les exigences par responsabilité",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
