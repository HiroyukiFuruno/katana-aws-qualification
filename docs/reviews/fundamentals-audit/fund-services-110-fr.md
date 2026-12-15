## fund-services-110
- locale: fr
- revision: 3
- correct: C,D
- asset SHA: dafff7e0dbcfdf4ea32dd87d96c770641bf12a45420b51eba6e28b35738dffb7
- question SHA: a2d212a3e2de40fa53528b5ef4d8aa98a0b790259d8851f3e32893801108aafe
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
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: 追跡番号の単純キー検索だけならDynamoDBも候補だが、要件を先に分解する手順は維持。画像保存と履歴検索の責務を一サービスへ固定する条件はない。
- locale reading judgement: fr は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "Organiser qui traite quoi et quand.",
      "explanation": "Cela fournit les éléments nécessaires pour choisir le mode d’exécution."
    },
    {
      "id": "B",
      "text": "Vérifier la forme des données et le mode de recherche.",
      "explanation": "Cela est nécessaire pour sélectionner le stockage et la base de données."
    },
    {
      "id": "C",
      "text": "Choisir d’abord les services que l’on connaît, puis adapter les exigences par la suite.",
      "explanation": "Décomposer et comparer d’abord les exigences."
    },
    {
      "id": "D",
      "text": "Faire systématiquement porter toutes les responsabilités par un seul service.",
      "explanation": "Envisager une combinaison de services par responsabilité."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-services-110",
  "objectiveId": "composition",
  "prompt": "L’équipe de développement d’un service de livraison stocke les images reçues des livreurs et crée une fonctionnalité permettant de rechercher l’historique des livraisons par numéro de suivi. Sélectionnez deux éléments incorrects parmi les étapes de sélection des services AWS.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "title": "Combinaison : décomposer les exigences par responsabilité",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
