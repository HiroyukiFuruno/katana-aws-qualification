## fund-iam-112
- locale: pt
- revision: 4
- correct: C,D
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: 56989f7356fb7d6b7ba9bb521bd5cee07c6d44bf08929a0a84b11ffdc61593fa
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
- condition-change: 条件変更: 業務を変えても保存主体と監査参照主体を分離し、主体/action/resource別に権限を限定する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Identificar as ações executadas pelo processo e os recursos de destino.",
      "explanation": "Isso fornece a base para as permissões necessárias."
    },
    {
      "id": "B",
      "text": "Separar as funções por entidade principal de execução.",
      "explanation": "Isso separa as entidades principais e permite rastreá-las."
    },
    {
      "id": "C",
      "text": "Permitir todas as operações para evitar a investigação de falhas.",
      "explanation": "Privilégios excessivos ampliam o escopo do impacto."
    },
    {
      "id": "D",
      "text": "Colocar uma chave de longo prazo sem validade na configuração compartilhada.",
      "explanation": "Isso cria problemas relacionados ao impacto de um vazamento e ao gerenciamento da revogação."
    },
    {
      "id": "E",
      "text": "Verificar o acesso real, incluindo Deny e as condições.",
      "explanation": "Isso confirma as permissões efetivas."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-iam-112",
  "objectiveId": "least-privilege",
  "prompt": "Um desenvolvedor que adiciona o processamento de compras executa separadamente um processo que armazena informações do pedido e um processo de auditoria que consulta o conteúdo do pedido. Ao projetar permissões para ambos, selecione duas políticas incorretas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Práticas recomendadas do IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "Privilégio mínimo e credenciais de curta duração",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
