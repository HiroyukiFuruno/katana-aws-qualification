## fund-cloud-111
- locale: pt
- revision: 4
- correct: A,B
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: 4cb148110fadf2a917c2df4370c48e87b15fc58adc0f7fa9582679d05c229f20
- source URLs: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display URL: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- display sources: https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html=>https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: data locality/法規制を変えてもRegion選定とAZ冗長化を別の要件として評価する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "No plano A, nenhuma das três instâncias na AZ A consegue continuar o processamento.",
      "explanation": "As três estavam na AZ A, que parou."
    },
    {
      "id": "B",
      "text": "No plano B, resta a instância da AZ B. É preciso verificar se ela consegue processar o volume de pedidos necessário.",
      "explanation": "Saber quantas instâncias restaram não basta para confirmar que há capacidade para receber os pedidos."
    },
    {
      "id": "C",
      "text": "Como o plano A tem mais instâncias, pelo menos uma continuará funcionando.",
      "explanation": "As três instâncias são afetadas pela falha da mesma AZ."
    },
    {
      "id": "D",
      "text": "Como ainda resta uma instância no plano B, não é necessário verificar o volume de pedidos que ela consegue processar.",
      "explanation": "A presença de uma instância em execução não garante a capacidade necessária."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-cloud-111",
  "objectiveId": "cloud-4",
  "prompt": "A equipe que opera o recebimento de pedidos avalia instâncias EC2 com o mesmo desempenho e a mesma função. No plano A, as três instâncias ficam na AZ A. No plano B, há uma instância na AZ A e uma na AZ B. A AZ A para por completo, mas a AZ B funciona normalmente. Quais duas afirmações sobre os recursos restantes logo após a falha e a continuidade do recebimento de pedidos estão corretas?",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "tradeoffs",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Regiões e zonas de disponibilidade",
    "url": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html"
  },
  "title": "Comparação entre número de instâncias e distribuição",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
