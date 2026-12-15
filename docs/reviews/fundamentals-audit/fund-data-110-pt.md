## fund-data-110
- locale: pt
- revision: 3
- correct: B
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: fb2b9eef8eb1583d47beef62feb6deffe3f86ad66ae47daef1956ace4b7b763e
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもsource codeのtokenを失効・交換しSecrets Managerからruntime取得する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "O token está no Secrets Manager e a aplicação o obtém por uma função de execução.",
      "explanation": "Separa o segredo do código e limita o acesso pela função."
    },
    {
      "id": "B",
      "text": "O token está como constante em texto claro no código-fonte e no histórico do repositório.",
      "explanation": "É preciso revogá-lo no emissor e substituí-lo; o novo token fica no Secrets Manager e é obtido pela função."
    },
    {
      "id": "C",
      "text": "O campo que contém o token é excluído dos logs de erros da API.",
      "explanation": "Reduz vazamentos pelos logs mantendo o diagnóstico."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-110",
  "objectiveId": "secrets",
  "prompt": "Um operador verifica uma aplicação de pedidos que usa um token de uma API externa. Qual ponto deve ser corrigido primeiro para administrar o token com segurança?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guia do usuário do AWS Secrets Manager",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "title": "Armazenamento de segredos",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
