## fund-cicd-004
- locale: it
- revision: 4
- correct: B,E
- asset SHA: 4d49834ed81d933cbb5b3be003fad2261b9299f57bccd6b71d73d1d9c4f37e53
- question SHA: a556ddcad4675bf05b2ac4ec044c43d5c017e0ffceef3bdaa2f2342080997cc4
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: 承認者や環境を変えてもmanual approvalを必要箇所へ限定し、無条件自動昇格にしない。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "La continuous delivery mantiene le modifiche sottoposte a test in uno stato in cui possono essere rilasciate in qualsiasi momento.",
      "explanation": "Questa è la descrizione corretta della delivery."
    },
    {
      "id": "B",
      "text": "La continuous delivery è un metodo che distribuisce sempre automaticamente in produzione senza approvazione umana.",
      "explanation": "È errato. La distribuzione automatica in produzione senza approvazione umana è il continuous deployment."
    },
    {
      "id": "C",
      "text": "Il continuous deployment è un metodo che distribuisce automaticamente in produzione le modifiche che hanno superato i gate di qualità definiti.",
      "explanation": "Questa è la descrizione corretta del deployment."
    },
    {
      "id": "D",
      "text": "L’approvazione manuale non sostituisce i test; può costituire un punto decisionale per verificare l’impatto e il monitoraggio.",
      "explanation": "Questa descrizione corrisponde al ruolo dell’approvazione illustrato nel testo."
    },
    {
      "id": "E",
      "text": "Se si imposta un’approvazione manuale, non è necessario eseguire build e test.",
      "explanation": "È errato. L’approvazione non sostituisce i controlli automatizzati."
    }
  ],
  "correct": [
    "B",
    "E"
  ],
  "id": "fund-cicd-004",
  "objectiveId": "cicd-2",
  "prompt": "Il responsabile del rilascio sceglie come distribuire l’API degli ordini dall’ambiente di verifica alla produzione. Scegli due affermazioni errate sulla continuous delivery e sul continuous deployment.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "delivery-deployment",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Approvazioni di AWS CodePipeline",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/approvals.html"
  },
  "title": "delivery e deployment",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
