## fund-cloud-106
- locale: pt
- revision: 3
- correct: C,D
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: 01dad874797d01e44491a9bb25bd8b5796d257b3ede5f1be815c52bdc184642f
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
- condition-change: 条件変更: S3等へ変えても暗号化設定/アクセス権など利用者設定責任は残る。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "O escopo gerenciado pelo cliente varia de acordo com os serviços utilizados.",
      "explanation": "As camadas gerenciadas pela AWS e as camadas gerenciadas pelo cliente diferem conforme o serviço."
    },
    {
      "id": "B",
      "text": "Cabe ao cliente verificar quem pode acessar os dados armazenados no S3.",
      "explanation": "As permissões dos dados são responsabilidade do cliente."
    },
    {
      "id": "C",
      "text": "Ao usar um serviço gerenciado, o cliente não precisa mais fazer nenhuma configuração de segurança.",
      "explanation": "A responsabilidade pelos dados e pelas permissões de acesso continua sendo do cliente."
    },
    {
      "id": "D",
      "text": "A AWS é responsável tanto pela atualização do sistema operacional convidado do EC2 quanto pelo controle de entrada e saída das instalações da AWS.",
      "explanation": "O cliente é responsável pelo sistema operacional convidado do EC2, enquanto a AWS é responsável pela segurança das instalações físicas."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-cloud-106",
  "objectiveId": "cloud-2",
  "prompt": "Uma equipe que usa dados armazenados no S3 e uma aplicação executada no EC2 está verificando as responsabilidades da AWS e do cliente. Em relação ao modelo de responsabilidade compartilhada, selecione as duas afirmações incorretas.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Modelo de Responsabilidade Compartilhada",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Responsabilidades que permanecem mesmo com serviços gerenciados",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
