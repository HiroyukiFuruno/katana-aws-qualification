## fund-cloud-001
- locale: pt
- revision: 4
- correct: B
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: 5afc9ffd4a7992191d9f00cdef5959f9ed32f69d16807268d2add474f4ac2f92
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: managed serviceを変えても、AWS側の基盤責任と利用者側の設定/データ責任の境界を確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Definir quem pode acessar os dados do cliente.",
      "explanation": "O cliente configura o acesso aos seus dados."
    },
    {
      "id": "B",
      "text": "Proteger fisicamente as instalações da AWS.",
      "explanation": "A proteção da infraestrutura física é responsabilidade da AWS."
    },
    {
      "id": "C",
      "text": "Atualizar o sistema operacional convidado gerenciado pelo cliente no EC2.",
      "explanation": "O cliente administra o sistema operacional convidado do EC2."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-001",
  "objectiveId": "cloud-2",
  "prompt": "A equipe que opera um aplicativo corporativo no EC2 está conferindo quem responde pela manutenção e pela resposta a incidentes. Segundo o modelo de responsabilidade compartilhada, qual das opções é responsabilidade da AWS?",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Shared Responsibility Model",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Responsabilidade compartilhada",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
