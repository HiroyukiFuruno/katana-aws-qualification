## fund-release-010
- locale: pt
- revision: 2
- correct: A
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: bc99a17171042571cbc82ceae9ab4b2e32392ae203e16b624a30ad1aee296726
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
      "text": "Adicione a nova coluna e mantenha a coluna antiga disponível durante o período de migração.",
      "explanation": "Os dados podem ser processados mesmo enquanto os aplicativos antigo e novo são executados simultaneamente."
    },
    {
      "id": "B",
      "text": "Exclua primeiro a coluna antiga e depois implante a versão atualizada.",
      "explanation": "Durante a migração, a versão anterior não poderá usar a coluna antiga, fazendo o processamento falhar."
    },
    {
      "id": "C",
      "text": "Exclua a coluna antiga sem confirmar a conclusão da migração dos dados.",
      "explanation": "Se algum dado for esquecido durante a migração, os valores poderão ser perdidos."
    }
  ],
  "correct": [
    "A"
  ],
  "id": "fund-release-010",
  "objectiveId": "release-4",
  "prompt": "A pessoa responsável pela API de membros renomeia uma coluna nos dados dos membros enquanto executa a versão anterior e a versão atualizada em paralelo. Selecione um procedimento seguro.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "database-recovery",
  "selectionPolarity": "correct",
  "source": {
    "label": "Orientação prescritiva da AWS: alterações de esquema de banco de dados",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "title": "Manter as colunas utilizáveis pelas versões antiga e nova",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
