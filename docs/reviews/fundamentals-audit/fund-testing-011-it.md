## fund-testing-011
- locale: it
- revision: 3
- correct: D
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: ad34c505fe8aaa203bc477ec1649bd8373c4a7adea532d804a51f3ef48afefba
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: CI段階を変えても変更を早期検証し、後段だけに失敗を先送りしない。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Registrare l'input della richiesta, la risposta HTTP effettiva, i log dell'errore e il commit interessato.",
      "explanation": "Conserva le condizioni necessarie per isolare e riprodurre la causa."
    },
    {
      "id": "B",
      "text": "Ridurre il test alla versione minima che riproduce l'errore con lo stesso input e cercare nei log la prima elaborazione diversa da quella prevista.",
      "explanation": "Consente di distinguere gli errori successivi a catena dalla prima anomalia."
    },
    {
      "id": "C",
      "text": "Eseguire il commit precedente riuscito e quello attuale alle stesse condizioni, analizzare l'effetto della modifica e, dopo la correzione, aggiungere un test di regressione con le stesse condizioni.",
      "explanation": "Condizioni di esecuzione uguali facilitano l'analisi dell'effetto della modifica, mentre il test di regressione verifica che lo stesso errore non ricompaia."
    },
    {
      "id": "D",
      "text": "Disabilitare il test fallito prima di indagare la causa, in modo che CI passi.",
      "explanation": "L'errore non verrebbe più rilevato e non sarebbe possibile confermare l'effetto della modifica."
    }
  ],
  "correct": [
    "D"
  ],
  "id": "fund-testing-011",
  "objectiveId": "failure-regression",
  "prompt": "Uno sviluppatore dell'API degli ordini ha modificato l'elaborazione del completamento dell'ordine. Nel test di integrazione CI, una richiesta d'ordine che in condizioni normali restituisce HTTP 201 ha restituito HTTP 500. Lo stesso test aveva avuto successo nel commit immediatamente precedente. Scegliere una misura inappropriata per indagare la causa e prevenirne la ripetizione.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Guida AWS all’integrazione continua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Gestione delle evidenze di errore",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
