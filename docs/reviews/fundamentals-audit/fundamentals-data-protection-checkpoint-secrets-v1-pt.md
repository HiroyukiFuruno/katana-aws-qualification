## fundamentals.data-protection.checkpoint.secrets.v1
- locale: pt
- revision: 2
- correct: D
- asset SHA: efe0bdf48b9703019d539086301837ca1da583cd84e48e9c624b75bf48d59fdf
- question SHA: 14b4dbc9693b2d56d9a6a537062558b0b08586ab675615af8ca6465e63889b7b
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもSecrets Managerへ移し取得主体を限定し、ログから値を除く。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.secrets.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Separar o armazenamento, a recuperação e a exibição de segredos",
  "prompt": "Um administrador de operações encontrou, no código-fonte e nos logs de erro, um token de uma API externa usada por um aplicativo de pedidos. Escolha uma ação para melhorar o gerenciamento de segredos.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "secrets",
  "sectionId": "secrets",
  "application": "apply",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Tornar os logs públicos para todos e monitorá-los",
      "explanation": "Isso amplia o alcance do vazamento."
    },
    {
      "id": "B",
      "text": "Movê-lo para outro arquivo de código-fonte",
      "explanation": "O problema do texto sem formatação permanece."
    },
    {
      "id": "C",
      "text": "Transformar a função de execução em uma função de administrador",
      "explanation": "Isso não resolve os problemas de armazenamento e exibição."
    },
    {
      "id": "D",
      "text": "Movê-lo para o Secrets Manager, restringir as entidades principais que podem recuperá-lo e remover o valor dos logs",
      "explanation": "Isso separa o armazenamento, a recuperação e a exibição."
    }
  ],
  "source": {
    "label": "AWS Secrets Manager User Guide",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "learning": {
    "reason": "Isso separa o armazenamento, a recuperação e a exibição.",
    "concept": "Segredos"
  }
}
```
