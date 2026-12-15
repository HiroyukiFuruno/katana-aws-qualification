## fund-testing-011
- locale: fr
- revision: 3
- correct: D
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: 86f551a8048dfd6fcd8cb4752421ae9aebc056465eb4f981ab486cbe631bf7e8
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
- condition-change: 条件変更: CI段階を変えても変更を早期検証し、後段だけに失敗を先送りしない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Consigner l'entrée de la requête, la réponse HTTP réelle, les journaux de l'échec et le commit concerné.",
      "explanation": "Les conditions nécessaires pour isoler et reproduire la cause sont ainsi conservées."
    },
    {
      "id": "B",
      "text": "Réduire le test à la version minimale qui reproduit l'échec avec la même entrée, puis rechercher dans les journaux le premier traitement qui diffère de l'attendu.",
      "explanation": "Cela permet de distinguer les erreurs en chaîne ultérieures de la première anomalie."
    },
    {
      "id": "C",
      "text": "Exécuter le commit précédent réussi et le commit actuel dans les mêmes conditions, rechercher l'effet de la modification, puis ajouter après correction un test de régression dans ces mêmes conditions.",
      "explanation": "Des conditions identiques facilitent l'analyse de l'effet de la modification, et le test de régression vérifie que le même défaut ne réapparaît pas."
    },
    {
      "id": "D",
      "text": "Désactiver le test en échec avant de rechercher la cause afin de faire passer CI.",
      "explanation": "L'échec ne serait plus détecté et l'effet de la modification ne pourrait pas être confirmé."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-testing-011",
  "objectiveId": "failure-regression",
  "prompt": "Un développeur de l'API de commande a modifié le traitement de finalisation de la commande. Dans le test d'intégration CI, une requête de commande qui renvoie normalement HTTP 201 a renvoyé HTTP 500. Le même test avait réussi avec le commit précédent. Choisissez une mesure inappropriée pour rechercher la cause et éviter sa réapparition.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Conseils AWS sur l’intégration continue",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Gestion des éléments probants d’un échec",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
