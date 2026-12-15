## fundamentals.core-services.checkpoint.storage.v1
- locale: pt
- revision: 2
- correct: A
- asset SHA: bd90e5b474d272355a69af15b1a531d89d7ce0f778b2bd478eaa1d64565e0d8e
- question SHA: 6a0ecc4824eb84cf0c35e54c264061d97143e0f7981cd46234141e956aa6de93
- source URLs: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display URL: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- display sources: https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html=>https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html
- AWS reachability: HTTP 200; canonical/redirect verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、設問のサービス責務と選択肢判断を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: prompt は指定されたAWS役割を一つ/二つ選ぶ条件、全選択肢は正答と各サービス責務の誤答理由を確認。
- condition-change: 条件変更: OSディスクとして接続・低レベルブロックI/Oが必要ならEBSを比較する。キーで共有し永続オブジェクトとして読む条件ではAが成立する。
- locale reading judgement: pt は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.core-services.checkpoint.storage.v1",
  "sectionId": "storage",
  "objectiveId": "storage",
  "prompt": "Um desenvolvedor precisa permitir que vários processos leiam a mesma imagem usando uma chave correspondente ao nome do arquivo. Não é necessário conectá-la como um disco do sistema operacional. Escolha um destino de armazenamento que atenda aos requisitos.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Armazená-la como um objeto do S3",
      "explanation": "A imagem compartilhada pode ser manipulada usando uma chave."
    },
    {
      "id": "B",
      "text": "Copiá-la para o EBS de cada instância do EC2",
      "explanation": "Será necessário gerenciar cópias individuais."
    },
    {
      "id": "C",
      "text": "Armazená-la somente no armazenamento temporário do Lambda",
      "explanation": "Esse não é um destino de armazenamento compartilhado persistente."
    },
    {
      "id": "D",
      "text": "Sempre dividi-la e armazená-la no RDS",
      "explanation": "Um banco de dados relacional não é obrigatório para armazenar imagens."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "Guia do usuário do Amazon S3",
    "url": "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html"
  },
  "category": "fundamentals.core-services",
  "revision": 2,
  "title": "Armazenamento: objeto ou disco conectado",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-learning"
}
```
