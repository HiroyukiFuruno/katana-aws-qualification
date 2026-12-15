## fund-testing-012
- locale: fr
- revision: 4
- correct: B,C
- asset SHA: 20cf9e1b8e7f2d8004555edd27a899c2717da8e6d6237f0eff08de7f1dd0e941
- question SHA: afed141cd64fe070e8e6f3533d6dcb1a61baa52eabca6e9ceeb425568269bdea
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 並列度を変えてもテスト分割と結果集約、相互依存の扱いを確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Séparer les environnements de test et, même avec une base de données externe partagée, utiliser des enregistrements différents pour chaque test.",
      "explanation": "Même si les environnements de test sont séparés, les tests peuvent modifier les mêmes lignes lorsqu’ils utilisent la même base de données externe. Séparer les données utilisées par chaque test évite les interférences."
    },
    {
      "id": "B",
      "text": "Partager le même enregistrement d’adresse de livraison entre tous les tests et s’en remettre à l’ordre d’exécution.",
      "explanation": "Cela nuit à la reproductibilité. Lorsque différents tests modifient les mêmes données, des réussites ou des échecs fortuits peuvent se produire."
    },
    {
      "id": "C",
      "text": "Omettre le nettoyage après un échec et laisser les données intermédiaires pour l’exécution suivante.",
      "explanation": "Cela nuit à la reproductibilité. Les données restantes modifient les conditions de l’exécution suivante."
    },
    {
      "id": "D",
      "text": "Inclure la préparation, l’exécution, le nettoyage et le rapport des résultats dans la procédure de test.",
      "explanation": "C’est la bonne conception pour réexécuter les mêmes conditions et conserver les éléments probants des résultats."
    },
    {
      "id": "E",
      "text": "Enregistrer les entrées, l’environnement de test et les journaux lors d’un échec, puis les utiliser pour rechercher la cause.",
      "explanation": "C’est la bonne démarche pour préserver les conditions de reproduction et les utiliser lors de l’investigation suivante et des tests de régression."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-testing-012",
  "objectiveId": "failure-regression",
  "prompt": "Un responsable qualité exécute en parallèle des tests d’intégration et des tests E2E qui écrivent dans la même base de données, en les concevant de façon à pouvoir reproduire chaque test individuellement en cas d’échec. Pour cette exigence, sélectionnez deux actions incorrectes.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Exécution de tests en parallèle dans AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html"
  },
  "title": "Gestion des effets secondaires des tests IT/E2E",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
