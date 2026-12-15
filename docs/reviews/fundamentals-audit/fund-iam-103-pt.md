## fund-iam-103
- locale: pt
- revision: 4
- correct: A
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: 9f58ee5635c6c25cd27302a00dc93b037f641c4e66dfe4ca08ed264fc1963494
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "A verificação da entidade principal é reforçada, mas a permissão para operações do S3 é gerenciada separadamente por políticas.",
      "explanation": "O MFA reforça a autenticação e não substitui as políticas de autorização."
    },
    {
      "id": "B",
      "text": "Passar pelo MFA permite ler e gravar em todos os buckets.",
      "explanation": "Uma autenticação bem-sucedida não significa permissão para todos os recursos."
    },
    {
      "id": "C",
      "text": "Como o MFA foi configurado, as políticas baseadas em recursos não são mais necessárias.",
      "explanation": "Autenticação e autorização são gerenciadas separadamente."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-iam-103",
  "objectiveId": "authn-authz",
  "prompt": "Você tornou o MFA obrigatório para o login no console. Selecione uma afirmação correta sobre as permissões para operações do S3.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "authn-authz",
  "selectionPolarity": "correct",
  "source": {
    "label": "MFA do AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_mfa.html"
  },
  "title": "Autenticação e autorização são questões distintas",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
