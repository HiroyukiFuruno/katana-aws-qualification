## fund-iam-111
- locale: fr
- revision: 4
- correct: A,E
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: 4de2f2357fc5b7c870b6707fa919a123498fb29d39e7c10b42440ed2380f85d8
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
- condition-change: 条件変更: 入出力を画像へ変えても、bucket/prefix・必要操作・temporary roleへ限定し個人keyを共有しない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Toujours autoriser la suppression dans tous les compartiments.",
      "explanation": "Les cibles et les actions doivent être limitées à ce qui est nécessaire."
    },
    {
      "id": "B",
      "text": "Identifier les compartiments S3 et les préfixes utilisés pour l’entrée et la sortie.",
      "explanation": "Cela limite les ressources cibles."
    },
    {
      "id": "C",
      "text": "Accorder au rôle de la tâche uniquement les opérations nécessaires.",
      "explanation": "Cela respecte le principe du moindre privilège."
    },
    {
      "id": "D",
      "text": "Envisager un rôle pouvant utiliser des informations d’identification temporaires.",
      "explanation": "Cela évite de distribuer des clés à long terme."
    },
    {
      "id": "E",
      "text": "Copier la clé d’accès personnelle du développeur dans la configuration de la tâche.",
      "explanation": "Le partage de clés personnelles nuit au suivi et à la révocation."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-iam-111",
  "objectiveId": "least-privilege",
  "prompt": "Un développeur autorise une tâche d’ingestion CSV à lire les fichiers CSV du compartiment S3 d’entrée et à écrire les résultats dans le compartiment de sortie, et rien de plus. Sélectionnez deux méthodes incorrectes pour accorder les autorisations.",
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
