## fund-cicd-004
- locale: fr
- revision: 4
- correct: B,E
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: 327d665709082669ed7785b13b060020c9358eb22f8e691f2b8f115dd94baf65
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: 承認者や環境を変えてもmanual approvalを必要箇所へ限定し、無条件自動昇格にしない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "La livraison continue maintient les modifications testées dans un état où elles peuvent être publiées à tout moment.",
      "explanation": "Il s’agit de la description correcte de delivery."
    },
    {
      "id": "B",
      "text": "La livraison continue est une méthode qui déploie toujours automatiquement jusqu’en production sans approbation humaine.",
      "explanation": "C’est incorrect. Le déploiement automatique jusqu’en production sans approbation humaine correspond au déploiement continu."
    },
    {
      "id": "C",
      "text": "Le déploiement continu est une méthode qui déploie automatiquement jusqu’en production les modifications ayant franchi les contrôles qualité définis.",
      "explanation": "Il s’agit de la description correcte de deployment."
    },
    {
      "id": "D",
      "text": "L’approbation manuelle ne remplace pas les tests ; elle peut constituer un point de décision pour vérifier l’impact et la supervision.",
      "explanation": "Cette affirmation correspond au rôle de l’approbation décrit dans l’énoncé."
    },
    {
      "id": "E",
      "text": "La mise en place d’une approbation manuelle permet de ne pas exécuter les builds et les tests.",
      "explanation": "C’est incorrect. L’approbation ne remplace pas les contrôles automatisés."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-004",
  "objectiveId": "cicd-2",
  "prompt": "La personne responsable de la mise en production choisit comment déployer l’API de commandes de l’environnement de validation vers la production. Choisissez deux affirmations incorrectes concernant la livraison continue et le déploiement continu.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Approbations AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "delivery et deployment",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
