## fund-cloud-101
- locale: pt
- revision: 2
- correct: A
- asset SHA: 0afe49cc7168300445521d704595a7a9e63b529dc873f396928fe7e0433cfc6d
- question SHA: c322a9a7de7e5867c29d1cc1b19f5b23d4e14077acd485f9e97cbf493c51c56d
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が一定でもelasticityではなく固定容量比較になるが、従量/需要変動ならcloud elasticityの利点が成立。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Solicitar recursos computacionais quando necessário e ajustar a capacidade de acordo com o uso.",
      "explanation": "Os recursos sob demanda são usados quando necessário e ajustados com base no uso real."
    },
    {
      "id": "B",
      "text": "Fixar desde o início o número máximo de instâncias esperado daqui a alguns anos.",
      "explanation": "Fixar o máximo não permite ajustar a capacidade com base no uso."
    },
    {
      "id": "C",
      "text": "Mudar para o maior tamanho sem medir o uso.",
      "explanation": "Sem medição, não é possível determinar o desempenho necessário nem os custos adicionais."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-cloud-101",
  "objectiveId": "cloud-1",
  "prompt": "A equipe de contabilidade está migrando para a nuvem uma carga de agregação interna cuja demanda computacional aumenta apenas no fim do mês. Escolha uma opção que corresponda à política de usar recursos computacionais somente quando necessário e ajustar a capacidade com base no uso real.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "on-demand",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS: Six advantages of cloud computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "title": "Uso sob demanda",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
