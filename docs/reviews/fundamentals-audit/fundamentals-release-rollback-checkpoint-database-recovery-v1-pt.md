## fundamentals.release-rollback.checkpoint.database-recovery.v1
- locale: pt
- revision: 2
- correct: C,D
- asset SHA: e1677c86e19c53eb84221d2c61be59f2741af328ba3033ac693a147e63442519
- question SHA: c83381d6c1303e99a4f270b47667fdd3c9b03b4bf39b399530d3cd73cbb19bae
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html|https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html|https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html=>https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/best-practices-for-managing-data-synchronization-and-schema-changes.html
- AWS reachability: original source 404; whitepaper supplemental URL reachable; provenance partial
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.release-rollback.checkpoint.database-recovery.v1",
  "sectionId": "database-recovery",
  "objectiveId": "release-4",
  "prompt": "Com as APIs de pedidos antiga e nova em execução simultaneamente, você vai alterar a coluna que armazena os destinos de entrega. Selecione duas ações que a equipe de operações deve realizar para garantir uma migração e uma recuperação seguras.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "A",
      "text": "Excluir a coluna antiga enquanto a versão anterior ainda estiver em execução",
      "explanation": "Se a versão anterior usar essa coluna, o processamento falhará."
    },
    {
      "id": "B",
      "text": "Não registrar as alterações do banco de dados",
      "explanation": "Um histórico de alterações é necessário para investigar incidentes e decidir como restaurar o sistema."
    },
    {
      "id": "C",
      "text": "Adicionar a nova coluna e testar antecipadamente as operações de leitura e gravação das versões antiga e nova",
      "explanation": "Isso verifica se as versões anterior e atualizada podem usar o mesmo banco de dados."
    },
    {
      "id": "D",
      "text": "Restaurar de um backup para um ambiente separado e tentar verificar os dados dos pedidos",
      "explanation": "Isso verifica os dados e os procedimentos necessários após a restauração."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "source": {
    "label": "Orientação prescritiva da AWS: alterações no esquema do banco de dados",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/blue-green-deployments/schema-changes.html"
  },
  "category": "fundamentals.release-rollback",
  "revision": 2,
  "title": "Criar uma estrutura de dados que possa ser usada pelos aplicativos antigo e novo",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11-learning",
  "learning": {
    "reason": "Isso verifica se as versões anterior e atualizada podem usar o mesmo banco de dados. Isso verifica os dados e os procedimentos necessários após a restauração.",
    "concept": "Primeiro adicione e migre; depois remova a estrutura antiga quando a versão anterior não for mais necessária."
  }
}
```
