## fundamentals.core-services.checkpoint.composition.v1
- locale: pt
- revision: 2
- correct: B,C
- asset SHA: bd90e5b474d272355a69af15b1a531d89d7ce0f778b2bd478eaa1d64565e0d8e
- question SHA: 08624c1a251f5f6f381b17455694de58a9d7e79b1c451d4851f60bc361506840
- source URLs: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html
- display URL: https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- display sources: https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html=>https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 画像変換が必要なら計算サービスを別責務で追加し、注文がリレーショナル結合中心ならRDSを比較する。画像保存をS3、検索をDB要件比較へ分ける条件ではB/Cが成立する。
- locale reading judgement: pt は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.composition.v1",
  "sectionId": "composition",
  "objectiveId": "composition",
  "prompt": "Uma equipe de desenvolvimento de comércio eletrônico está projetando funções para armazenar e transformar imagens de produtos e para que a equipe pesquise pedidos. Escolha duas formas adequadas de dividir as responsabilidades pelo armazenamento de imagens e pelas pesquisas de pedidos, respectivamente.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "B",
      "text": "Atribuir o armazenamento de imagens a objetos do S3",
      "explanation": "As imagens podem ser armazenadas e recuperadas por chave."
    },
    {
      "id": "C",
      "text": "Comparar a pesquisa de pedidos com os requisitos do RDS ou do DynamoDB",
      "explanation": "Usar as características da pesquisa como entrada para a seleção do banco de dados."
    },
    {
      "id": "A",
      "text": "Concentrar todos os requisitos em arquivos gerenciados manualmente no EBS",
      "explanation": "Isso ignora a diferença entre formatos de armazenamento e consultas."
    },
    {
      "id": "D",
      "text": "Executar a transformação de imagens apenas com a funcionalidade de pesquisa do banco de dados",
      "explanation": "A transformação é uma responsabilidade de computação."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Combinação: decompor requisitos em responsabilidades",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
