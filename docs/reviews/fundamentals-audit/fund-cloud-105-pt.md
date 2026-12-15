## fund-cloud-105
- locale: pt
- revision: 3
- correct: C
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: 71b2dfba002ebc33e92408ef920955db406417d68b2a21f68febc6ddceafa202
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
- condition-change: 条件変更: EC2から別計算サービスへ変えても、OS等の管理範囲はサービスに応じて再確認し、全責任移転とはしない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "A equipe do cliente planeja a atualização e verifica o funcionamento após aplicá-la.",
      "explanation": "O cliente administra o sistema operacional convidado."
    },
    {
      "id": "B",
      "text": "A segurança das instalações físicas e a atualização do sistema operacional convidado são responsabilidades de camadas diferentes.",
      "explanation": "A AWS protege a infraestrutura física, e o cliente administra o sistema operacional convidado."
    },
    {
      "id": "C",
      "text": "Como o EC2 roda na AWS, a equipe pode deixar a atualização do sistema operacional convidado a cargo da AWS.",
      "explanation": "A organização que usa o EC2 planeja e aplica as atualizações de segurança do sistema operacional convidado."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cloud-105",
  "objectiveId": "cloud-2",
  "prompt": "A pessoa responsável pela operação de um aplicativo corporativo identificou que o sistema operacional convidado do EC2 gerenciado pela equipe precisa de uma atualização de segurança. Ao planejar a atualização, qual avaliação contraria a divisão de responsabilidades com a AWS?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Modelo de responsabilidade compartilhada",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Atualização do sistema operacional da EC2",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
