## fundamentals.core-services.checkpoint.database.v1
- locale: pt
- revision: 2
- correct: B
- asset SHA: bd90e5b474d272355a69af15b1a531d89d7ce0f778b2bd478eaa1d64565e0d8e
- question SHA: 985e00e2ebd862be2a15cb55b1560517f1827025a6a26d4b5590d52fefaa36e5
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html|https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 固定キー中心で結合/複数行トランザクションが不要ならDynamoDBを比較する。顧客ID・日時検索、結合、同時更新の条件ではBが第一候補になる。
- locale reading judgement: pt は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.database.v1",
  "sectionId": "database",
  "objectiveId": "database",
  "prompt": "Um desenvolvedor pesquisa pedidos por ID do cliente e data e faz a junção de várias tabelas. São necessárias transações para atualizações simultâneas de pedidos e detalhes. Escolha um serviço a ser considerado primeiro.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "Considerar o RDS e verificar os requisitos relacionais",
      "explanation": "Junções e transações são os critérios de comparação."
    },
    {
      "id": "A",
      "text": "Escolher sempre o DynamoDB sem analisar os requisitos",
      "explanation": "Escolha o DynamoDB após verificar o design das chaves."
    },
    {
      "id": "C",
      "text": "Fazer a junção usando apenas nomes de arquivos do S3",
      "explanation": "O S3 não fornece junções relacionais."
    },
    {
      "id": "D",
      "text": "Usar o EBS diretamente como um banco de dados compartilhado entre várias AZs",
      "explanation": "O EBS não fornece recursos de consulta de banco de dados."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "Visão geral dos serviços de banco de dados da AWS",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Banco de dados: escolher com base nas consultas",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
