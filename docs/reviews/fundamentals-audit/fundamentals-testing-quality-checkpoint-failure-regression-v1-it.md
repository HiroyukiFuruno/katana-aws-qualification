## fundamentals.testing-quality.checkpoint.failure-regression.v1
- locale: it
- revision: 2
- correct: B
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: a8a5fb8a41351ac21833af02a5e2815e6147dedbefecdb6368ccb75a23aa412f
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html=>https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 修正対象を変えても再発防止テストを追加し、同じ失敗を回帰検査する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.failure-regression.v1",
  "revision": 2,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Riprodurre gli errori per poter rilevare lo stesso difetto",
  "prompt": "Uno sviluppatore ha confermato in produzione un difetto che calcola in modo errato l’importo della fattura per un valore limite dell’input. Dopo la correzione, seleziona una procedura per rilevare il ripetersi dello stesso difetto.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "failure-regression",
  "sectionId": "failure-regression",
  "application": "integrate",
  "correct": [
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Eliminare i log e riscrivere tutto il codice",
      "explanation": "In questo modo si perdono le evidenze e la verificabilità."
    },
    {
      "id": "B",
      "text": "Fissare l’input minimo e aggiungere un test di regressione dopo aver corretto la causa",
      "explanation": "È possibile rilevare il ripetersi del difetto seguendo l’ordine: riprodurre, correggere e infine fissare il comportamento con un test di regressione."
    },
    {
      "id": "C",
      "text": "Segnalare che è stato corretto senza aggiungere un test",
      "explanation": "Non è possibile rilevare il ripetersi nelle stesse condizioni."
    },
    {
      "id": "D",
      "text": "Simulare tutti i confini esterni",
      "explanation": "Questo nasconde i problemi reali di integrazione."
    }
  ],
  "source": {
    "label": "Guida AWS sull’integrazione continua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "È possibile rilevare il ripetersi del difetto seguendo l’ordine: riprodurre, correggere e infine fissare il comportamento con un test di regressione.",
    "concept": "Ordine per prevenire le regressioni"
  }
}
```
