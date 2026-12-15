## fund-cloud-102
- locale: pt
- revision: 3
- correct: B
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: 7750ca59a02844bf471fda2b3f101bd3b35975509b2c27aee09a3b3b90ace13c
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 利用量を事前確定できる場合でもcapacity planningの意味は変わるが、cloudの可変支出との比較軸は維持。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Verificar o custo dos discos e dos dados que foram mantidos.",
      "explanation": "Mesmo após a parada da instância, os recursos de armazenamento mantidos podem gerar cobranças."
    },
    {
      "id": "B",
      "text": "Como a instância foi parada, o volume EBS mantido deixa de ser cobrado.",
      "explanation": "Parar uma instância EC2 sob demanda interrompe a cobrança pelo uso da instância, mas o volume EBS mantido continua sendo cobrado."
    },
    {
      "id": "C",
      "text": "Separar os dados necessários para a retomada dos recursos que já não são necessários.",
      "explanation": "Identificar por que cada recurso é mantido ajuda a conciliar os custos com os requisitos da retomada."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-cloud-102",
  "objectiveId": "cloud-1",
  "prompt": "Uma pessoa da equipe de operações parou a instância EC2 sob demanda dedicada ao processamento em lote noturno. Ela manteve o volume EBS que guarda os resultados para retomar o processamento depois. Qual avaliação sobre os custos após a parada e os recursos necessários para retomar é incorreta?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Custos que permanecem após a interrupção",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
