## fund-iam-103
- locale: es
- revision: 4
- correct: A
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: d77fabcebef96a92ba30830e3d6b7e9cb0f8e06c526099f81aec3a162cd5007f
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
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "La verificación de la entidad principal se refuerza, pero el permiso para las operaciones de S3 se administra por separado mediante políticas.",
      "explanation": "MFA refuerza la autenticación y no sustituye las políticas de autorización."
    },
    {
      "id": "B",
      "text": "Superar MFA permite leer y escribir en todos los buckets.",
      "explanation": "Una autenticación correcta no significa que se tengan permisos para todos los recursos."
    },
    {
      "id": "C",
      "text": "Como se ha configurado MFA, las políticas basadas en recursos ya no son necesarias.",
      "explanation": "La autenticación y la autorización se administran por separado."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-103",
  "objectiveId": "authn-authz",
  "prompt": "Has hecho obligatorio el uso de MFA para iniciar sesión en la consola. Seleccione una afirmación correcta sobre los permisos para las operaciones de S3.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "MFA de AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html"
  },
  "title": "La autenticación y la autorización son cuestiones distintas",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
