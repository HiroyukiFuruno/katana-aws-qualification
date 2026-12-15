## fund-services-110
- locale: pt
- revision: 3
- correct: C,D
- asset SHA: bd90e5b474d272355a69af15b1a531d89d7ce0f778b2bd478eaa1d64565e0d8e
- question SHA: 5b5cca4d7cce03dc4a72234c0bd56b5468c8fea3bfad2ed4fa977073e6760fe2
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
- learning: 確認済み
- observed prompt/choices/explanations: 写真/配送シナリオ、全選択肢、誤答2件と各説明を確認。
- condition-change: 条件変更: 追跡番号の単純キー検索だけならDynamoDBも候補だが、要件を先に分解する手順は維持。画像保存と履歴検索の責務を一サービスへ固定する条件はない。
- locale reading judgement: pt は正本と同じ選択条件・正答IDを保持し、保存/計算/DB/IAMの責務反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.core-services",
  "choices": [
    {
      "id": "A",
      "text": "Organizar quem processa o quê e quando.",
      "explanation": "Isso fornece elementos para decidir o método de execução."
    },
    {
      "id": "B",
      "text": "Confirmar o formato dos dados e o método de pesquisa.",
      "explanation": "Isso é necessário para selecionar o armazenamento e o banco de dados."
    },
    {
      "id": "C",
      "text": "Escolher primeiro os serviços conhecidos e adaptar os requisitos a eles depois.",
      "explanation": "Primeiro decompor e comparar os requisitos."
    },
    {
      "id": "D",
      "text": "Sempre atribuir todas as responsabilidades a um único serviço.",
      "explanation": "Considerar a combinação de serviços por responsabilidade."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-services-110",
  "objectiveId": "composition",
  "prompt": "A equipe de desenvolvimento do serviço de entregas armazena as imagens recebidas dos entregadores e cria uma funcionalidade para pesquisar o histórico de entregas pelo número de rastreamento. Escolha duas opções incorretas como etapas para selecionar serviços da AWS.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "composition",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS Well-Architected Framework",
    "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/framework.html"
  },
  "title": "Combinação: decompor os requisitos por responsabilidade",
  "unitId": "fundamentals.core-services",
  "version": "2026-11-rebuild"
}
```
