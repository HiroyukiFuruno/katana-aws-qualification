## fund-iam-110
- locale: fr
- revision: 4
- correct: B,D
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: 96965fe69661100d5fabddd62a89dc18db0eaef98aa93b94b45719016c6cd0f3
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: CSVの頻度やprefixを変えても、必要action/resourceへの最小権限と共有長期key回避は維持する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Préciser les actions requises ainsi que les ressources d’entrée et de sortie.",
      "explanation": "Cela traduit les exigences en autorisations."
    },
    {
      "id": "B",
      "text": "Accorder des autorisations d’administrateur sur toutes les ressources pour vérifier le fonctionnement.",
      "explanation": "Cela accorde plus d’autorisations que nécessaire."
    },
    {
      "id": "C",
      "text": "Attribuer au principal de la tâche uniquement les rôles requis.",
      "explanation": "Cela sépare les autorisations par principal."
    },
    {
      "id": "D",
      "text": "Partager une seule clé d’accès à long terme avec tout le monde et toutes les applications.",
      "explanation": "Il est impossible de suivre le principal ou de révoquer la clé."
    },
    {
      "id": "E",
      "text": "Réexaminer les autorisations en fonction de l’utilisation réelle.",
      "explanation": "Les autorisations inutilisées peuvent être réduites."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-iam-110",
  "objectiveId": "least-privilege",
  "prompt": "Un administrateur des opérations configure une tâche d’ingestion CSV exécutée chaque jour afin qu’elle puisse lire les fichiers depuis l’emplacement d’entrée et écrire uniquement les résultats du traitement. Sélectionnez deux options incorrectes pour une conception respectant le principe du moindre privilège.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Bonnes pratiques IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "Moindre privilège et informations d’identification à courte durée",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
