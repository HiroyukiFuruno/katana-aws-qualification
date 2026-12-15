## fund-iam-105
- locale: pt
- revision: 4
- correct: C
- asset SHA: 772a8ad8875926872ef83df9ec06fa2af852cade86663d359c1a14c963dc9b7d
- question SHA: f6ebac1c35963c315c17df3d03863f52ca28519a4fb8ae38d952acee401762cd
- source URLs: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display sources: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 必要API/resourceを変えてもexecution roleと最小権限を使い、長期access keyをsourceへ埋め込まない。
- locale reading judgement: pt は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Associe ao EC2 uma função que tenha apenas as operações necessárias do S3.",
      "explanation": "Isso concede à entidade principal de execução as permissões mínimas necessárias."
    },
    {
      "id": "B",
      "text": "A aplicação obtém e usa credenciais temporárias da função.",
      "explanation": "Assim, é possível executar operações da AWS sem distribuir chaves de longo prazo."
    },
    {
      "id": "C",
      "text": "Escreva uma chave de acesso de longo prazo diretamente no código-fonte.",
      "explanation": "Evite essa prática devido aos riscos de vazamento e de gerenciamento da revogação das credenciais."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-iam-105",
  "objectiveId": "principal-role",
  "prompt": "Uma aplicação no EC2 grava resultados em um prefixo específico de um bucket do S3. Selecione uma maneira incorreta de conceder permissões.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Funções do IAM para EC2",
    "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html"
  },
  "title": "Condições de entidades principais e de assunção de funções",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
