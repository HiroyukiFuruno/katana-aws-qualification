## fund-data-108
- locale: fr
- revision: 2
- correct: B
- asset SHA: bfddb58b04da9a9bd736c2d040d7c7ecb037a3e9f3e1925401569b2029eeac55
- question SHA: 27f2a9674c4fe1fdd4f2f708e5298061ad56cdab78213afb625cb364f70ee1e8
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
- condition-change: 条件変更: RTO/RPO目標を変えても分離restore後の時間・整合性確認を行う。
- locale reading judgement: fr は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Mesurer le temps de reprise et le comparer au RTO",
      "explanation": "Cela permet de mesurer concrètement le temps nécessaire."
    },
    {
      "id": "B",
      "text": "Ne pas vérifier le nombre de commandes après la restauration",
      "explanation": "Il est alors impossible de déterminer la cohérence."
    },
    {
      "id": "C",
      "text": "Vérifier le point de reprise et le comparer au RPO",
      "explanation": "Cela permet de vérifier jusqu’où la reprise est allée."
    },
    {
      "id": "D",
      "text": "Définir une cible de restauration isolée et la tester",
      "explanation": "Préparer d’abord une cible de restauration qui n’a aucun impact sur la production."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-108",
  "objectiveId": "recovery",
  "prompt": "L’équipe d’exploitation du service de commandes vérifie, en prévision d’une panne, si elle peut restaurer les données de commandes à partir d’une sauvegarde de base de données. Des objectifs définissent le temps de reprise et la quantité de données qui peut être perdue. Sélectionnez une procédure incorrecte pour la vérification.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Tests de restauration AWS Backup",
    "url": "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html"
  },
  "title": "Objectifs de reprise",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
