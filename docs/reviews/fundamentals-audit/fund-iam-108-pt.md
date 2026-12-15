## fund-iam-108
- locale: pt
- revision: 4
- correct: B,E
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: e7de6a44096ca2a6943bdb8536f14cc6c1a58567c9dd6041f9124e0a4782f8f2
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: identity policy以外にresource policy/conditionを追加しても、action/resource一致とexplicit denyを評価する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Conceder permissões de administrador sem verificar o destino.",
      "explanation": "Isso oculta a causa e cria permissões excessivas."
    },
    {
      "id": "B",
      "text": "Verificar se a ação solicitada e o recurso correspondem ao Allow.",
      "explanation": "Isso ajuda a isolar uma incompatibilidade do destino."
    },
    {
      "id": "C",
      "text": "Excluir e recriar o S3.",
      "explanation": "Isso não investiga a causa da avaliação da negação."
    },
    {
      "id": "D",
      "text": "Ignorar o Deny se a autenticação for bem-sucedida.",
      "explanation": "Uma negação explícita ainda se aplica mesmo quando a autenticação é bem-sucedida."
    },
    {
      "id": "E",
      "text": "Verificar as negações explícitas e as condições nas políticas baseadas em recursos.",
      "explanation": "Isso verifica as condições aplicáveis além do Allow."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-iam-108",
  "objectiveId": "policy-deny",
  "prompt": "A leitura do S3 foi negada mesmo havendo um Allow. Selecione duas investigações corretas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "policy-deny",
  "selectionPolarity": "correct",
  "source": {
    "label": "Lógica de avaliação de políticas do IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html"
  },
  "title": "Considerar as negações explícitas além do Allow",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
