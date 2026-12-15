## fundamentals.data-protection.checkpoint.recovery.v1
- locale: fr
- revision: 2
- correct: B
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: 976581c967f200c7ce8637a6693e1ec554b4f4880583859bae0fb747ba72c871
- source URLs: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display URL: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- display sources: https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html=>https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup対象を変えても分離先restore、時間、整合性、接続を記録する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.recovery.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Vérifier séparément la réussite de la sauvegarde et la restaurabilité",
  "prompt": "Un administrateur de base de données a confirmé que la création de la sauvegarde a réussi. Il n’a pas encore été vérifié si le traitement des commandes peut reprendre dans l’objectif de délai de récupération (RTO). Choisissez une vérification à effectuer ensuite.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "recovery",
  "sectionId": "recovery",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Considérer la notification de réussite comme une trace d’audit et terminer.",
      "explanation": "Cela ne démontre pas la restaurabilité."
    },
    {
      "id": "B",
      "text": "Restaurer vers une destination isolée et consigner la durée, l’intégrité et la connectivité de l’application.",
      "explanation": "Cela permet de comparer l’objectif au résultat mesuré."
    },
    {
      "id": "C",
      "text": "Supprimer les données de production et tenter une restauration.",
      "explanation": "Ce n’est pas un test sûr."
    },
    {
      "id": "D",
      "text": "Modifier le RTO pour le faire correspondre au résultat mesuré.",
      "explanation": "La mesure doit être effectuée au préalable."
    }
  ],
  "source": {
    "label": "Tests de restauration AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "learning": {
    "reason": "Cela permet de comparer l’objectif au résultat mesuré.",
    "concept": "Vérification de la restauration"
  }
}
```
