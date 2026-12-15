## fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1
- locale: pt
- revision: 3
- correct: B
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: acf6b41445caaaf91d2ab5790880cfef3dca9f3d10f212f74e8d4f2f67050261
- source URLs: https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display sources: https://aws.amazon.com/compliance/shared-responsibility-model/=>https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: EC2/S3等サービスを変えても、AWS基盤と利用者設定・データの責任分担はサービスモデルに応じて確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.shared-responsibility.v1",
  "sectionId": "shared-responsibility",
  "objectiveId": "cloud-2",
  "prompt": "A equipe de operações encontrou uma vulnerabilidade em uma biblioteca usada pelo aplicativo interno que ela própria instalou no EC2. Qual ação cabe à equipe segundo o modelo de responsabilidade compartilhada da AWS?",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "B",
      "text": "Planejar a atualização da biblioteca internamente e verificar o funcionamento do aplicativo após atualizá-la.",
      "explanation": "Quem instala um aplicativo em uma instância EC2 é responsável por atualizar o aplicativo e suas dependências."
    },
    {
      "id": "A",
      "text": "Esperar que a AWS atualize a biblioteca usada pelo aplicativo.",
      "explanation": "O uso do EC2 não transfere a manutenção da biblioteca para a AWS."
    },
    {
      "id": "C",
      "text": "Deixar a atualização sem responsável porque a responsabilidade é compartilhada.",
      "explanation": "O modelo define as responsabilidades de cada parte."
    },
    {
      "id": "D",
      "text": "Pedir à equipe do data center físico que aplique o patch do aplicativo.",
      "explanation": "A proteção das instalações físicas e a atualização do aplicativo em execução no EC2 são responsabilidades de camadas diferentes."
    }
  ],
  "correct": [
    "B"
  ],
  "source": {
    "label": "AWS: Modelo de responsabilidade compartilhada",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "O que fica sob responsabilidade da AWS e o que você deve proteger",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
