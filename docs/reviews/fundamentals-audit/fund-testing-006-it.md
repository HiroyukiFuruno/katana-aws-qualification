## fund-testing-006
- locale: it
- revision: 2
- correct: A,E
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: 8c12af6e5bf39834b6c5ec894b34f9020b41b7138474389357c51be8b6514817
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
- condition-change: 条件変更: flaky testや環境差を変えても無条件retryで成功扱いにせず、再現性と失敗原因を確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Isolare i dati di test e salvare l’input, il risultato effettivo, il commit e l’ambiente di convalida quando si verifica un errore.",
      "explanation": "Questo previene la contaminazione da parte di altre esecuzioni e consente di analizzare le stesse condizioni di errore."
    },
    {
      "id": "B",
      "text": "Sostituire l’autenticazione effettiva e il formato dei dati dell’API di consegna esclusivamente con mock di test unitari.",
      "explanation": "Questo non consente di verificare il confine effettivo del servizio, che è lo scopo di un test di integrazione."
    },
    {
      "id": "C",
      "text": "Ogni volta che il test non riesce, adattare il valore atteso alla risposta effettiva dell’API di consegna.",
      "explanation": "Adattare il valore atteso al risultato effettivo impedisce di rilevare le violazioni del contratto."
    },
    {
      "id": "D",
      "text": "Usare i dati di test condivisi così come sono e omettere la pulizia dopo un errore.",
      "explanation": "Altre esecuzioni possono modificare i dati, causando superamenti o errori accidentali."
    },
    {
      "id": "E",
      "text": "Progettare la preparazione, l’esecuzione e la pulizia, quindi confrontare il valore atteso al confine effettivo.",
      "explanation": "In questo modo l’ambiente di convalida e le prove rimangono riutilizzabili mentre si verifica il confine effettivo."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-testing-006",
  "objectiveId": "test-design",
  "prompt": "Un tecnico dei test sta analizzando errori intermittenti in un test di integrazione che collega un servizio per gli ordini e un’API di consegna. Seleziona due approcci corretti per un’analisi e una convalida riproducibili.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guida AWS sull’integrazione continua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Esecuzione ripetuta con un confine esterno",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
