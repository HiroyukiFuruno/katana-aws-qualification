## fund-release-012
- locale: pt
- revision: 2
- correct: B,E
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: 4098278d0aa006b20f4ef75f74405f8cfbc0119185a11aac7ade6cada8febd1e
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Verifique se a versão anterior consegue ler os dados gravados pela versão atualizada.",
      "explanation": "Essa verificação é necessária para reverter o aplicativo."
    },
    {
      "id": "B",
      "text": "Considere que aplicar a versão anterior também reverterá automaticamente as alterações de esquema.",
      "explanation": "A implantação do aplicativo não reverte a estrutura do banco de dados."
    },
    {
      "id": "C",
      "text": "Prepare um destino de restauração e verifique se o aplicativo consegue usar os dados restaurados.",
      "explanation": "É possível validar que a combinação dos dados e do aplicativo funciona."
    },
    {
      "id": "D",
      "text": "Ao restaurar a partir de um backup, decida como tratar as novas reservas criadas após a realização do backup.",
      "explanation": "Os dados criados após o momento da restauração poderão ser perdidos."
    },
    {
      "id": "E",
      "text": "Como a criação do backup foi bem-sucedida, ignore a validação do procedimento de restauração.",
      "explanation": "A existência de um backup, por si só, não confirma o procedimento de restauração nem o tempo necessário."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-release-012",
  "objectiveId": "release-4",
  "prompt": "Uma versão atualizada de uma API de reservas também altera a estrutura dos dados. A equipe de operações está planejando até que ponto o aplicativo e os dados podem ser restaurados em caso de falha. Selecione duas ideias incorretas.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Orientação prescritiva da AWS: alterações de esquema de banco de dados",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "Distinguir a recuperação do aplicativo da recuperação dos dados",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
