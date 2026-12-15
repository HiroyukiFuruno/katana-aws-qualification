## fundamentals.identity-access.checkpoint.least-privilege.v1
- locale: fr
- revision: 2
- correct: D,A
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: e1e8e5be6159f7b9fcc9fb0adf055846523267d0d8639c877a46b354d7ece585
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力prefixやactionを変えてもexecution roleと必要範囲だけを許可し全AWS adminにはしない.
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.least-privilege.v1",
  "sectionId": "least-privilege",
  "objectiveId": "least-privilege",
  "prompt": "Un développeur restreint les autorisations d’une fonction Lambda qui lit des images depuis un préfixe d’entrée dans S3 et écrit les résultats traités dans un préfixe de sortie. Choisissez deux stratégies appropriées.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "D",
      "text": "N’autoriser que les préfixes et les actions nécessaires",
      "explanation": "Limiter les ressources cibles et les opérations au périmètre nécessaire."
    },
    {
      "id": "A",
      "text": "Utiliser les informations d’identification temporaires du rôle d’exécution",
      "explanation": "Cela évite de distribuer des clés à long terme."
    },
    {
      "id": "B",
      "text": "Accorder des autorisations administratives pour tous les services AWS",
      "explanation": "Il s’agit d’autorisations excessives qui dépassent les exigences."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Bonnes pratiques IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Moindre privilège et informations d’identification à courte durée",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
