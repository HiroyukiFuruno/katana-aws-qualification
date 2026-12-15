## fundamentals.identity-access.checkpoint.principal-role.v1
- locale: fr
- revision: 2
- correct: D
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: 688fd839352d63ba3fb0aae44871f738400a07581f9a9fbc0abeb4a30b7f5a95
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: batch時間を変えてもtrusted role assumeとtemporary credentials、必要S3操作限定を維持する。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.principal-role.v1",
  "sectionId": "principal-role",
  "objectiveId": "principal-role",
  "prompt": "Un responsable des opérations autorise un traitement par lots exécuté sur AWS à écrire dans S3 uniquement pendant les 3 heures de son exécution. Sélectionnez une seule méthode d’attribution des autorisations qui répond à cette exigence.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "Le principal du traitement par lots assume un rôle approuvé et n’effectue que les opérations S3 nécessaires à l’aide d’informations d’identification temporaires.",
      "explanation": "Les conditions de confiance, les autorisations et la durée peuvent être séparées."
    },
    {
      "id": "A",
      "text": "Distribuer des clés d’administrateur permanentes à tous les développeurs.",
      "explanation": "Il s’agit d’informations d’identification partagées, excessives et valables à long terme."
    },
    {
      "id": "B",
      "text": "Rendre S3 accessible en écriture de manière anonyme.",
      "explanation": "Le principal et la cible ne peuvent pas être limités."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "Rôles IAM AWS",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Sujet et conditions pour assumer un rôle",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
