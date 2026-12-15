## fund-testing-012
- locale: it
- revision: 4
- correct: B,C
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: d638207d7c79f4056018cbdf422b785ae5a2ba4befb2274f76bbf96dca2066f8
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 並列度を変えてもテスト分割と結果集約、相互依存の扱いを確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Separare gli ambienti di verifica e, anche condividendo un database esterno, usare record diversi per ogni test.",
      "explanation": "Anche se gli ambienti di verifica sono separati, i test possono modificare le stesse righe quando usano lo stesso database esterno. Separare i dati utilizzati da ogni test evita le interferenze."
    },
    {
      "id": "B",
      "text": "Condividere lo stesso record dell’indirizzo di consegna tra tutti i test e affidarsi all’ordine di esecuzione.",
      "explanation": "Questo compromette la riproducibilità. Quando test diversi modificano gli stessi dati, possono verificarsi superamenti o errori accidentali."
    },
    {
      "id": "C",
      "text": "Omettere la pulizia dopo un errore e lasciare dati intermedi per l’esecuzione successiva.",
      "explanation": "Questo compromette la riproducibilità. I dati residui modificano le condizioni dell’esecuzione successiva."
    },
    {
      "id": "D",
      "text": "Includere preparazione, esecuzione, pulizia e report dei risultati nella procedura di test.",
      "explanation": "Questo è il design corretto per eseguire nuovamente le stesse condizioni e conservare le evidenze dei risultati."
    },
    {
      "id": "E",
      "text": "Salvare gli input, l’ambiente di verifica e i log degli errori e usarli per indagare la causa.",
      "explanation": "Questa è la risposta corretta per preservare le condizioni di riproduzione e usarle nell’indagine successiva e nei test di regressione."
    }
  ],
  "correct": [
    "B",
    "C"
  ],
  "id": "fund-testing-012",
  "objectiveId": "failure-regression",
  "prompt": "Un responsabile della qualità esegue in parallelo test di integrazione e test E2E che scrivono nello stesso database, progettandoli in modo che i singoli test possano essere riprodotti in caso di errore. Per questo requisito, selezionare due azioni errate.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "failure-regression",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Esecuzione di test paralleli in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/parallel-test.html"
  },
  "title": "Gestione degli effetti collaterali dei test IT/E2E",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
