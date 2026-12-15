## fund-data-107
- locale: fr
- revision: 3
- correct: A,B
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: f09bfcedb1d78a3ca8cb923c406695ab4894482feeb42cc248dfba694d4d019c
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: backup成功通知を変えてもrestore可能性、分離テスト、上書き回避を実測する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Enregistrer la notification de réussite et arrêter.",
      "explanation": "Une création réussie ne suffit pas à démontrer l’utilisabilité."
    },
    {
      "id": "B",
      "text": "Effectuer une restauration avec écrasement inconditionnelle vers la base de données de production.",
      "explanation": "Ce n’est pas une procédure de test sûre."
    },
    {
      "id": "C",
      "text": "Restaurer vers une destination isolée et vérifier l’intégrité ainsi que la connectivité de l’application.",
      "explanation": "La vérification peut être effectuée au moyen d’une restauration réelle et d’un contrôle de l’utilisabilité."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-data-107",
  "objectiveId": "recovery",
  "prompt": "La tâche AWS Backup a réussi. Sélectionnez deux étapes suivantes incorrectes pour vérifier la capacité de récupération.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Test de restauration AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Test de restauration",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
