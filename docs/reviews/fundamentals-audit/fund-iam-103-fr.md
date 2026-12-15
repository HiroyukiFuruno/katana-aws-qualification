## fund-iam-103
- locale: fr
- revision: 4
- correct: A
- asset SHA: 6d11ee7780f6c548cb7ba1050750dd82fd5cba18425d8a8e4fe29e2d408a526f
- question SHA: 31c5129f8559b0b2cb010888a6ffd683da6c1f08c3c5e06e639dfb9a26e6b7f3
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: MFA方式をCLI/sessionへ変えても、MFAは認証強化でありS3許可policyを置き換えない。
- locale reading judgement: fr は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "La vérification de l’entité principale est renforcée, mais l’autorisation des opérations S3 est gérée séparément par des politiques.",
      "explanation": "La MFA renforce l’authentification et ne remplace pas les politiques d’autorisation."
    },
    {
      "id": "B",
      "text": "Le fait de réussir la MFA permet de lire et d’écrire dans tous les compartiments.",
      "explanation": "Une authentification réussie n’implique pas une autorisation pour toutes les ressources."
    },
    {
      "id": "C",
      "text": "La MFA étant configurée, les politiques basées sur les ressources ne sont plus nécessaires.",
      "explanation": "L’authentification et l’autorisation sont gérées séparément."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-103",
  "objectiveId": "authn-authz",
  "prompt": "Vous avez rendu l’authentification MFA obligatoire pour la connexion à la console. Sélectionnez une affirmation correcte concernant les autorisations pour les opérations S3.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "MFA AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html"
  },
  "title": "L’authentification et l’autorisation sont deux questions distinctes",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
