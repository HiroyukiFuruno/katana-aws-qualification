## fundamentals.core-services.checkpoint.compute.v1
- locale: pt
- revision: 2
- correct: D
- asset SHA: bd90e5b474d272355a69af15b1a531d89d7ce0f778b2bd478eaa1d64565e0d8e
- question SHA: 8889acd1777c7dd612808504c98c15032ca7881b4db61d87be7c5a6ce5838efa
- source URLs: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display URL: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- display sources: https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html=>https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: 長時間処理またはOSの詳細管理が必要ならLambda前提は変わり、EC2等を比較する。短時間かつS3到着イベント・OS管理不要の条件ではDが成立する。
- locale reading judgement: pt は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.compute.v1",
  "sectionId": "compute",
  "objectiveId": "compute",
  "prompt": "Um desenvolvedor precisa executar uma transformação curta somente quando um arquivo chega ao S3. Escolha uma forma de executá-la sem que a equipe gerencie o sistema operacional.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "Executar o Lambda em resposta a um evento do S3",
      "explanation": "Isso permite o processamento orientado a eventos sem gerenciar um sistema operacional de servidor."
    },
    {
      "id": "A",
      "text": "Fazer login manualmente no EC2 e executar",
      "explanation": "A operação manual do sistema operacional não atende aos requisitos."
    },
    {
      "id": "B",
      "text": "Usar o S3 como ambiente de execução",
      "explanation": "O S3 é um serviço de armazenamento."
    },
    {
      "id": "C",
      "text": "Salvar comandos no DynamoDB",
      "explanation": "O DynamoDB não é um ambiente de execução de comandos."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS Lambda com Amazon S3",
    "url": "https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Computação: quem gerencia o ambiente de execução",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
