## fund-iam-111
- locale: pt
- revision: 4
- correct: A,E
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: 12ce5a09eae4137b2f0699eabbb62ddcbd47cba7413cea65ed5d64d08bc0bb8e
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
- condition-change: 条件変更: 入出力を画像へ変えても、bucket/prefix・必要操作・temporary roleへ限定し個人keyを共有しない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Permitir sempre a exclusão em todos os buckets.",
      "explanation": "Os destinos e as ações devem ser limitados ao necessário."
    },
    {
      "id": "B",
      "text": "Identificar os buckets e prefixos do S3 usados para entrada e saída.",
      "explanation": "Isso limita os recursos de destino."
    },
    {
      "id": "C",
      "text": "Conceder à função do trabalho somente as operações necessárias.",
      "explanation": "Isso segue o princípio do privilégio mínimo."
    },
    {
      "id": "D",
      "text": "Considerar uma função que possa usar credenciais temporárias.",
      "explanation": "Isso evita distribuir chaves de longo prazo."
    },
    {
      "id": "E",
      "text": "Copiar a chave de acesso pessoal do desenvolvedor para a configuração do trabalho.",
      "explanation": "O compartilhamento de chaves pessoais prejudica o rastreamento e a revogação."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-iam-111",
  "objectiveId": "least-privilege",
  "prompt": "Um desenvolvedor permite que um trabalho de ingestão de CSV leia os CSVs no bucket de entrada do S3 e grave os resultados no bucket de saída, e nada mais. Selecione duas formas incorretas de conceder permissões.",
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
