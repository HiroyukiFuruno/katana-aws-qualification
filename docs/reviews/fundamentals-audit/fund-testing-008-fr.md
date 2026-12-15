## fund-testing-008
- locale: fr
- revision: 2
- correct: B,D
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: 589a832b15cd232adb1148651f85ea1f0276842d113b460af0b358373a01514f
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
- condition-change: 条件変更: suiteを分割してもテスト結果を統合し、失敗を欠落させない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Faire échouer le quality gate, arrêter le déploiement vers l’environnement suivant et enregistrer le rapport CodeBuild.",
      "explanation": "En cas d’échec d’un contrôle obligatoire ou de seuil non atteint, il faut arrêter les étapes suivantes et conserver les éléments probants."
    },
    {
      "id": "B",
      "text": "Abaisser le seuil de couverture cette fois uniquement afin de respecter le calendrier de mise en production.",
      "explanation": "C’est incorrect. Abaisser le standard pour l’adapter au résultat annule le rôle du quality gate."
    },
    {
      "id": "C",
      "text": "Examiner les rapports de test spécifiés sous reports dans le fichier buildspec de CodeBuild, puis vérifier le commit ciblé et l’environnement d’exécution.",
      "explanation": "L’association des rapports aux conditions d’exécution permet d’analyser les taux d’échec et les tendances des causes."
    },
    {
      "id": "D",
      "text": "Supprimer le rapport en échec et utiliser uniquement une nouvelle exécution comme preuve de réussite.",
      "explanation": "C’est incorrect. La suppression du rapport d’échec fait perdre la base nécessaire à l’analyse de la cause et à la validation de la nouvelle exécution."
    },
    {
      "id": "E",
      "text": "Après avoir corrigé la cause, relancer sous les mêmes conditions obligatoires.",
      "explanation": "Le maintien des conditions définies rend la décision reproductible."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-testing-008",
  "objectiveId": "quality-gates",
  "prompt": "Un responsable de mise en production a détecté dans CodeBuild l’échec d’un test d’intégration obligatoire et un taux de couverture insuffisant. Sélectionnez deux actions incorrectes avant le déploiement en production.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Rapports de test dans AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Gestion des rapports CodeBuild",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
