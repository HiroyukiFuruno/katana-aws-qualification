## fund-cicd-012
- locale: it
- revision: 5
- correct: B,D
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: ebc7e8f0d6079f6609e11f5f7ba4c2d350b55e699de4ad4d9803944e3d5beae4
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
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Distribuire gli stessi artefatti convalidati a una parte dell’ambiente di produzione e ampliare l’ambito del rilascio solo quando vengono soddisfatti criteri predefiniti.",
      "explanation": "L’uso degli stessi artefatti mantiene la coerenza con la convalida. Limitare l’ambito del rilascio riduce la probabilità che un incidente si propaghi."
    },
    {
      "id": "B",
      "text": "Per rilasciare come previsto, aumentare il limite superiore della percentuale di errori accettabile dopo il superamento dei criteri.",
      "explanation": "Aumentare il limite superiore della percentuale di errori accettabile dopo averlo superato allenta a posteriori i criteri di arresto predefiniti e può ampliare l’impatto sugli utenti."
    },
    {
      "id": "C",
      "text": "Registrare in anticipo i criteri di accettazione, la persona responsabile in caso di errore, la posizione di archiviazione dei log e la procedura per eseguire nuovamente l’operazione.",
      "explanation": "Le decisioni di arrestare e rieseguire possono seguire la stessa procedura anche se cambia la persona responsabile."
    },
    {
      "id": "D",
      "text": "Eliminare i log dei test non riusciti e gli artefatti della versione che funzionava normalmente prima di distribuirli nuovamente.",
      "explanation": "In questo modo si perdono i record necessari per analizzare la causa e gli artefatti che potrebbero essere usati per il rollback."
    },
    {
      "id": "E",
      "text": "Se i criteri non vengono soddisfatti, interrompere l’ampliamento dell’ambito del rilascio, correggere la causa e quindi eseguire nuovamente il test nelle stesse condizioni.",
      "explanation": "I risultati possono essere verificati con gli stessi criteri, consentendo di decidere se procedere nuovamente."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-012",
  "objectiveId": "cicd-4",
  "prompt": "Il personale operativo distribuisce nuovi artefatti di build a una parte dell’ambiente di produzione e amplia gradualmente l’ambito del rilascio, continuando a usare gli stessi artefatti testati per limitare l’impatto. Seleziona due approcci errati per questo metodo di distribuzione.",
  "requiredChoices": 2,
  "revision": 5,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Configurazioni di distribuzione di AWS CodeDeploy",
    "url": "https://docs.aws.amazon.com/codedeploy/latest/userguide/deployment-configurations.html"
  },
  "title": "Gestione della promozione graduale",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
