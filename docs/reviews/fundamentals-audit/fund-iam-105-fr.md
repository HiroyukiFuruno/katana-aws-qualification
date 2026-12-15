## fund-iam-105
- locale: fr
- revision: 4
- correct: C
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: db418de0fc4d4f0ed6c98d21d64c258ad49ebbca9e300ede6f0b945c9c85be61
- source URLs: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display sources: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 必要API/resourceを変えてもexecution roleと最小権限を使い、長期access keyをsourceへ埋め込まない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Associer à EC2 un rôle qui ne possède que les opérations S3 nécessaires.",
      "explanation": "Cela accorde à l’entité principale d’exécution le minimum d’autorisations nécessaire."
    },
    {
      "id": "B",
      "text": "L’application obtient et utilise des informations d’identification temporaires à partir du rôle.",
      "explanation": "Cela permet d’effectuer des opérations AWS sans distribuer de clés à long terme."
    },
    {
      "id": "C",
      "text": "Inscrire directement une clé d’accès à long terme dans le code source.",
      "explanation": "Cette pratique doit être évitée en raison des risques de fuite et de gestion de la révocation des informations d’identification."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-iam-105",
  "objectiveId": "principal-role",
  "prompt": "Une application exécutée sur EC2 écrit les résultats dans un préfixe spécifique d’un compartiment S3. Sélectionnez une méthode incorrecte pour accorder les autorisations.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Rôles IAM pour EC2",
    "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html"
  },
  "title": "Conditions relatives aux entités principales et à l’assomption de rôle",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
