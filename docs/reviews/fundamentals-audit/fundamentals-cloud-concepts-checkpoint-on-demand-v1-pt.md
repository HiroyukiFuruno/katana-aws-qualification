## fundamentals.cloud-concepts.checkpoint.on-demand.v1
- locale: pt
- revision: 3
- correct: A
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: f8c64f1f1ea569354b5961f16ba952c70b172260d881f35b5d45d1313a009111
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html=>https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が長期間一定なら購入形態比較が必要だが、需要変動時の従量利用は初期費用を抑える選択肢になる。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.on-demand.v1",
  "sectionId": "on-demand",
  "objectiveId": "cloud-1",
  "prompt": "A equipe de operações do sistema financeiro mantém a mesma quantidade de instâncias EC2 sob demanda todos os dias, dimensionada para o pico do fim do mês. Nos dias comuns, o volume de processamento dos pedidos é menor, mas no fim do mês são necessárias instâncias suficientes para o pico. Qual medida reduz o custo do tempo de execução e permite continuar processando os pedidos?",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Meça o volume de processamento nos dias comuns e no fim do mês. Mantenha apenas as instâncias necessárias no dia a dia e aumente a quantidade antes do processamento de fim de mês.",
      "explanation": "Ajustar a quantidade ao volume de cada período mantém a capacidade no fim do mês e evita que instâncias desnecessárias fiquem em execução nos outros dias."
    },
    {
      "id": "B",
      "text": "Mantenha nos dias comuns a mesma quantidade de instâncias necessária no fim do mês.",
      "explanation": "As instâncias excedentes continuam em execução e gerando cobranças nos dias comuns."
    },
    {
      "id": "C",
      "text": "Troque todas as instâncias EC2 por tipos maiores sem medir o volume de processamento.",
      "explanation": "Aumentar o tamanho das instâncias não indica quantas são necessárias em cada período nem permite avaliar o custo."
    },
    {
      "id": "D",
      "text": "Mantenha a quantidade do pico nos dias comuns e suponha que a cobrança das instâncias cairá se a utilização da CPU diminuir.",
      "explanation": "A cobrança de uma instância EC2 sob demanda não diminui apenas porque seu uso de CPU está baixo."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS: Seis vantagens da computação em nuvem",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Provisione quando necessário e reavalie a quantidade necessária",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
