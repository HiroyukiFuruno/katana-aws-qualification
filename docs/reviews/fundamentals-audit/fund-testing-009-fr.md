## fund-testing-009
- locale: fr
- revision: 4
- correct: A,B
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: 81bed78e9e732c9965ec8f1e39d17883fb5c128debd3cb725d63af31ee5548ea
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: quality gate条件を変えても成功件数だけでなく失敗/未実行を判定する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Exécuter les tests d'intégration obligatoires sur le commit candidat destiné à la production et utiliser leur succès pour décider de la mise en production.",
      "explanation": "Utiliser le résultat du même commit que le candidat livré permet de confirmer que ce candidat a réussi le contrôle obligatoire."
    },
    {
      "id": "B",
      "text": "Exporter les données brutes des résultats vers Amazon S3, associer le SHA du commit à l'ID de build CodeBuild et les conserver jusqu'à l'audit 90 jours plus tard.",
      "explanation": "Conserver le résultat associé au build permet de retracer même après 90 jours le résultat du contrôle de la modification livrée."
    },
    {
      "id": "C",
      "text": "Passer le candidat en production même si ses tests échouent, dès lors que le commit précédent a réussi.",
      "explanation": "Le résultat du commit précédent ne permet pas de vérifier les exigences du candidat."
    },
    {
      "id": "D",
      "text": "Le jour de l'audit, consulter uniquement le rapport de test standard de CodeBuild.",
      "explanation": "Le rapport standard expire 30 jours après sa création."
    },
    {
      "id": "E",
      "text": "Conserver les résultats des tests, mais ne les associer ni à un commit ni à un build.",
      "explanation": "Il est alors impossible de savoir à quel candidat le résultat de la vérification correspond."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-testing-009",
  "objectiveId": "quality-gates",
  "prompt": "Un responsable des mises en production vérifie dans AWS CodeBuild un commit candidat destiné à l'environnement de staging. Il ne doit passer en production que si les tests d'intégration obligatoires réussissent, et un auditeur doit pouvoir confirmer 90 jours plus tard quel commit a réussi la vérification. Choisissez deux mesures qui satisfont les deux exigences.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "Rapports de test dans AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Éléments probants pour les décisions de promotion",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
