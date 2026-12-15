## fund-cloud-103
- locale: pt
- revision: 3
- correct: A,B
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: e52c89daba7b060e5b5675d335efce9fe488598cfbabb8405f09d42d5c9cb698
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/scaling-overview.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: workloadを別サービスへ変えても、初期費用/運用費用と需要変動の比較を分離する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Meça o uso nos dias comuns e comece com uma configuração que permita aumentar a capacidade até o nível necessário antes do fim do mês.",
      "explanation": "Use medições para definir a capacidade dos dias comuns e prepare-se para adicionar instâncias antes do fim do mês."
    },
    {
      "id": "B",
      "text": "Retire a capacidade de computação adicional depois que a consolidação terminar.",
      "explanation": "Isso evita manter recursos desnecessários em execução durante o período de menor demanda."
    },
    {
      "id": "C",
      "text": "Mantenha todos os recursos operando sempre na capacidade máxima.",
      "explanation": "Essa prática impede ajustar os custos à variação da carga."
    },
    {
      "id": "D",
      "text": "Use o ajuste automático sem verificar suas condições ou limites.",
      "explanation": "Mesmo com automação, é necessário verificar as condições e os limites de ajuste."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-103",
  "objectiveId": "cloud-1",
  "prompt": "A equipe de operações do sistema de pedidos está revendo os recursos de computação usados na consolidação dos pedidos porque o volume só aumenta no fim do mês. Quais duas medidas garantem a capacidade necessária no fim do mês e evitam manter recursos excedentes em execução nos dias comuns?",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Carga que aumenta apenas no fim do mês",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
