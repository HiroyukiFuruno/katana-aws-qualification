## fund-cicd-012
- locale: fr
- revision: 5
- correct: B,D
- asset SHA: 51a18e3c135e966a42d93cbd26535994fea3b4c0b6579c0cce22cfbe16e11c0e
- question SHA: 07a5ffa19fae0db30fc54732de18f27660a3b332d00d3dca0ae4724f479dff03
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: deployment strategyを変えてもCodeDeploy deployment configurationのtraffic/health条件を確認する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Distribuer les mêmes artefacts validés sur une partie de la production et n’élargir le périmètre de mise en production que lorsque les critères prédéfinis sont remplis.",
      "explanation": "L’utilisation des mêmes artefacts préserve la cohérence avec la validation. La limitation du périmètre de mise en production réduit le risque de propagation d’un incident."
    },
    {
      "id": "B",
      "text": "Pour publier comme prévu, relever la limite supérieure du taux d’erreur acceptable après le dépassement des critères.",
      "explanation": "Relever la limite supérieure du taux d’erreur acceptable après l’avoir dépassée assouplit a posteriori les critères d’arrêt prédéfinis et peut étendre l’impact sur les utilisateurs."
    },
    {
      "id": "C",
      "text": "Consigner à l’avance les critères d’acceptation, la personne responsable en cas d’échec, l’emplacement de stockage des journaux et la procédure de nouvelle exécution.",
      "explanation": "Les décisions d’arrêter et de relancer peuvent suivre la même procédure même lorsque la personne responsable change."
    },
    {
      "id": "D",
      "text": "Supprimer les journaux des tests échoués et les artefacts de la version qui fonctionnait normalement avant de les redistribuer.",
      "explanation": "Cela fait perdre les enregistrements nécessaires à l’analyse de la cause et les artefacts qui pourraient servir au rétablissement."
    },
    {
      "id": "E",
      "text": "Si les critères ne sont pas remplis, arrêter l’élargissement du périmètre de mise en production, corriger la cause, puis effectuer un nouveau test dans les mêmes conditions.",
      "explanation": "Les résultats peuvent être vérifiés avec les mêmes critères, ce qui permet de décider s’il faut reprendre la progression."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-012",
  "objectiveId": "cicd-4",
  "prompt": "Les responsables de l’exploitation déploient de nouveaux artefacts de build sur une partie de la production et élargissent progressivement le périmètre de mise en production tout en utilisant les mêmes artefacts testés afin de limiter l’impact. Sélectionnez deux approches incorrectes pour cette méthode de déploiement.",
  "requiredChoices": 2,
  "revision": 5,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configurations de déploiement AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
  },
  "title": "Exploitation d’une promotion progressive",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
