## fundamentals.identity-access.checkpoint.least-privilege.v1
- locale: pt
- revision: 2
- correct: D,A
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: 4febba740fae105975c0900b93e119b5f8f218467a20463354f42bfe567d2ddf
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力prefixやactionを変えてもexecution roleと必要範囲だけを許可し全AWS adminにはしない.
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.least-privilege.v1",
  "sectionId": "least-privilege",
  "objectiveId": "least-privilege",
  "prompt": "Um desenvolvedor está restringindo as permissões de uma função do Lambda que lê imagens de um prefixo de entrada no S3 e grava os resultados processados em um prefixo de saída. Escolha duas políticas apropriadas.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "D",
      "text": "Permitir apenas os prefixos e as ações necessários",
      "explanation": "Restringir os recursos de destino e as operações ao escopo necessário."
    },
    {
      "id": "A",
      "text": "Usar credenciais temporárias da função de execução",
      "explanation": "Isso evita a distribuição de chaves de longo prazo."
    },
    {
      "id": "B",
      "text": "Conceder permissões administrativas para todos os serviços da AWS",
      "explanation": "São permissões excessivas além dos requisitos."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Práticas recomendadas do IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Privilégio mínimo e credenciais de curta duração",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
