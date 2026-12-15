## fund-iam-110
- locale: pt
- revision: 4
- correct: B,D
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: da0968bd3fd15a1ed61f369a4e681f858003aba5002585cc1814686dbda94f28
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
- condition-change: 条件変更: CSVの頻度やprefixを変えても、必要action/resourceへの最小権限と共有長期key回避は維持する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Especificar as ações necessárias e os recursos de entrada e saída.",
      "explanation": "Isso transforma os requisitos em permissões."
    },
    {
      "id": "B",
      "text": "Conceder permissões de administrador para todos os recursos a fim de verificar o funcionamento.",
      "explanation": "Isso concede mais permissões do que o necessário."
    },
    {
      "id": "C",
      "text": "Atribuir ao principal do trabalho somente as funções necessárias.",
      "explanation": "Isso separa as permissões por principal."
    },
    {
      "id": "D",
      "text": "Compartilhar uma única chave de acesso de longo prazo com todas as pessoas e aplicações.",
      "explanation": "Não é possível rastrear nem revogar o principal."
    },
    {
      "id": "E",
      "text": "Revisar as permissões com base no uso real.",
      "explanation": "É possível reduzir as permissões não utilizadas."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-iam-110",
  "objectiveId": "least-privilege",
  "prompt": "Um administrador de operações configura um trabalho de ingestão de CSV executado diariamente para que ele possa ler arquivos do local de entrada e gravar somente os resultados do processamento. Selecione duas opções incorretas como um projeto de privilégio mínimo.",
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
