## fund-iam-104
- locale: es
- revision: 4
- correct: B
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: d6568bb42da30f9cd5b3a69c782e3f2237713eb86b52005f1779b5ab67100801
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 主体をEC2/Lambda/人へ変えても、role assume後のtemporary credentialsという境界は同じ。
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Es una identidad de IAM que concede permisos a la entidad principal que asume el rol.",
      "explanation": "Las políticas de permisos se asocian a los roles."
    },
    {
      "id": "B",
      "text": "Siempre tiene una contraseña a largo plazo y una clave de acceso a largo plazo.",
      "explanation": "La asunción de roles suele utilizar credenciales temporales de STS."
    },
    {
      "id": "C",
      "text": "Los servicios de AWS, como EC2, pueden asumir el rol.",
      "explanation": "Se puede configurar un rol que confíe en un servicio."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-iam-104",
  "objectiveId": "principal-role",
  "prompt": "Seleccione una afirmación incorrecta sobre los roles de IAM.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Roles de AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "title": "Entidad principal y condiciones para asumir roles",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
