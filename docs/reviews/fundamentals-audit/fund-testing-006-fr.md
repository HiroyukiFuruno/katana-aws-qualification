## fund-testing-006
- locale: fr
- revision: 2
- correct: A,E
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: 945454853e3c95159b8e9e9f88a1b403a731ca1bdc920029b76860591ed5afeb
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: flaky testや環境差を変えても無条件retryで成功扱いにせず、再現性と失敗原因を確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Isoler les données de test et enregistrer l’entrée, le résultat réel, le commit et l’environnement de validation en cas d’échec.",
      "explanation": "Cela évite la contamination par d’autres exécutions et permet d’enquêter sur les mêmes conditions d’échec."
    },
    {
      "id": "B",
      "text": "Remplacer l’authentification réelle et le format de données de l’API de livraison uniquement par des mocks de test unitaire.",
      "explanation": "Cela ne permet pas de vérifier la frontière réelle du service, ce qui est l’objectif d’un test d’intégration."
    },
    {
      "id": "C",
      "text": "À chaque échec, ajuster la valeur attendue pour qu’elle corresponde à la réponse réelle de l’API de livraison.",
      "explanation": "Faire correspondre la valeur attendue au résultat réel empêche de détecter les violations du contrat."
    },
    {
      "id": "D",
      "text": "Utiliser les données de test partagées telles quelles et omettre le nettoyage après un échec.",
      "explanation": "D’autres exécutions peuvent modifier les données, ce qui entraîne des réussites ou des échecs accidentels."
    },
    {
      "id": "E",
      "text": "Concevoir la préparation, l’exécution et le nettoyage, puis comparer la valeur attendue à la frontière réelle.",
      "explanation": "Cela permet de conserver l’environnement de validation et les éléments de preuve réutilisables tout en validant la frontière réelle."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-testing-006",
  "objectiveId": "test-design",
  "prompt": "Un ingénieur de test enquête sur des échecs intermittents d’un test d’intégration reliant un service de commande et une API de livraison. Sélectionnez deux méthodes correctes pour mener une enquête et une validation reproductibles.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guide AWS sur l’intégration continue",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Réexécuter un test avec une frontière externe",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
