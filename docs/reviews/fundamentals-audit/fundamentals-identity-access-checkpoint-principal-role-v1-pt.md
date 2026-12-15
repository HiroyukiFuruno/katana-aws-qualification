## fundamentals.identity-access.checkpoint.principal-role.v1
- locale: pt
- revision: 2
- correct: D
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: d9ab0a8663ddddc27cbf0532fd6f3ecaa8e5f206380e6cbe70bf03156efdfea4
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
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.principal-role.v1",
  "sectionId": "principal-role",
  "objectiveId": "principal-role",
  "prompt": "Um profissional de operações concede a um lote executado na AWS permissão para gravar no S3 somente durante as 3 horas em que ele estiver em execução. Selecione uma forma de conceder permissões que atenda a esse requisito.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "A entidade principal do lote assume uma função confiável e executa somente as operações necessárias do S3 usando credenciais temporárias.",
      "explanation": "As condições de confiança, as permissões e a duração podem ser separadas."
    },
    {
      "id": "A",
      "text": "Distribuir chaves de administrador permanentes a todos os desenvolvedores.",
      "explanation": "São credenciais compartilhadas excessivas e de longo prazo."
    },
    {
      "id": "B",
      "text": "Tornar o S3 público para gravação anônima.",
      "explanation": "Não é possível limitar a entidade principal e o destino."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "Funções do AWS IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Condições da entidade principal e de assunção da função",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
