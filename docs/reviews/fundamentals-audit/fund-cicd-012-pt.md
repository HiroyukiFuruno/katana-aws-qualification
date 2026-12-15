## fund-cicd-012
- locale: pt
- revision: 5
- correct: B,D
- asset SHA: 937fc1a4aa464b3da5c14ddbca14ceeb44596a9fb70bc818ddf601f7086b290a
- question SHA: 9bb8e3e15af16717fb045cac125a3d690b9d683e06b2f2161ff43df63fa81660
- source URLs: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display URL: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- display sources: https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html=>https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: deployment strategyを変えてもCodeDeploy deployment configurationのtraffic/health条件を確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Distribua os mesmos artefatos testados para parte da produção e amplie o escopo da versão somente quando os critérios predefinidos forem atendidos.",
      "explanation": "Usar os mesmos artefatos preserva a consistência com a validação. Limitar o escopo da versão reduz a probabilidade de um incidente se espalhar."
    },
    {
      "id": "B",
      "text": "Para liberar conforme o cronograma, aumente o limite superior da taxa de erro aceitável depois que os critérios forem excedidos.",
      "explanation": "Relaxar a condição de interrupção depois de observar a implantação em produção pode expor os usuários a mais erros do que a equipe concordou em tolerar."
    },
    {
      "id": "C",
      "text": "Registre antecipadamente os critérios de aceitação, a pessoa responsável quando ocorrer uma falha, o local de armazenamento dos logs e o procedimento de reexecução.",
      "explanation": "As decisões de interromper e reexecutar podem seguir o mesmo procedimento mesmo quando a pessoa responsável mudar."
    },
    {
      "id": "D",
      "text": "Exclua os logs dos testes que falharam e os artefatos da versão que estava funcionando normalmente antes de redistribuí-los.",
      "explanation": "Isso elimina os registros necessários para investigar a causa e os artefatos que poderiam ser usados para rollback."
    },
    {
      "id": "E",
      "text": "Se os critérios não forem atendidos, interrompa a ampliação do escopo da versão, corrija a causa e teste novamente nas mesmas condições.",
      "explanation": "Os resultados podem ser verificados com os mesmos critérios, permitindo decidir se é possível prosseguir novamente."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-012",
  "objectiveId": "cicd-4",
  "prompt": "A equipe de operações implanta novos artefatos de build em parte da produção e amplia o escopo da versão enquanto usa os mesmos artefatos testados para limitar o impacto. Selecione duas abordagens incorretas para esse método de implantação.",
  "requiredChoices": 2,
  "revision": 5,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configurações de implantação do AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
  },
  "title": "Operação de promoção gradual",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
