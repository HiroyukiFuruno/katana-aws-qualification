## fund-services-109
- locale: pt
- revision: 3
- correct: A,E
- asset SHA: bd90e5b474d272355a69af15b1a531d89d7ce0f778b2bd478eaa1d64565e0d8e
- question SHA: eab3ec304c8a3e96dcf99296bb2651a17afe75f718a7a8b91a3395d5a113ee9d
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html|https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html|https://docs.aws.amazon.com/lambda/latest/dg/with-s3.html|https://docs.aws.amazon.com/whitepapers/latest/aws-overview/database.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: OS常駐処理を要求するならS3単独は不適、到着イベントの短時間変換を外すならLambda選定は設問外。検索がキー中心ならDynamoDB、IAMは写真保存先ではなく認可に限定する。
- locale reading judgement: pt は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "Armazenar as fotos originais em uma política do IAM.",
      "explanation": "Uma política do IAM define permissões de acesso."
    },
    {
      "id": "B",
      "text": "Armazenar as fotos originais no S3.",
      "explanation": "As fotos podem ser armazenadas como objetos."
    },
    {
      "id": "C",
      "text": "Comparar uma transformação do Lambda acionada por um evento de chegada.",
      "explanation": "Isso é adequado para um processamento curto e orientado por eventos."
    },
    {
      "id": "D",
      "text": "Escolher o banco de dados com base nos requisitos de pesquisa das publicações.",
      "explanation": "Comparar o método de pesquisa e os requisitos de consistência."
    },
    {
      "id": "E",
      "text": "Executar um serviço residente no sistema operacional usando apenas o S3.",
      "explanation": "O S3 não é um ambiente de execução de computação."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-services-109",
  "objectiveId": "composition",
  "prompt": "A equipe de desenvolvimento de um aplicativo de compartilhamento de fotos armazena as fotos publicadas, cria miniaturas quando elas são recebidas e permite que os usuários pesquisem suas publicações. Escolha duas opções incorretas quanto à divisão do processamento na AWS.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Visão geral dos serviços de armazenamento da AWS",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html"
  },
  "title": "Combinação: decompor os requisitos por responsabilidade",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
