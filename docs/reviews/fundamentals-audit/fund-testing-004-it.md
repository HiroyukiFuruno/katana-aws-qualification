## fund-testing-004
- locale: it
- revision: 3
- correct: C,D
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: d5b5f34d9dd40d8d1eb849a3a9661d3edf576ff49297dd47c9445bcf41488c1b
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
- condition-change: 条件変更: branchや変更頻度を変えてもCIで自動テストと品質確認を継続する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Registrare in ogni caso di test il prodotto, l'indirizzo di consegna, l'ora dell'ordine e le spese di spedizione previste.",
      "explanation": "Registrare input, ora e valore atteso consente di verificare di nuovo le spese nelle stesse condizioni dell'ordine."
    },
    {
      "id": "B",
      "text": "Controllare l'ora usata durante il test e indicare esplicitamente il fuso orario.",
      "explanation": "Allineare ora e fuso orario consente di riprodurre le condizioni prima e dopo il cambio delle spese di spedizione."
    },
    {
      "id": "C",
      "text": "Impostare come valore atteso delle spese di spedizione il valore restituito dall'API degli ordini in quella esecuzione.",
      "explanation": "In questo modo anche un errore di implementazione entra nel valore atteso, che invece deve essere definito dalla specifica."
    },
    {
      "id": "D",
      "text": "In caso di errore, registrare solo il giorno di esecuzione e non conservare l'ora dell'ordine né il fuso orario.",
      "explanation": "Le condizioni non possono essere riprodotte."
    },
    {
      "id": "E",
      "text": "Eseguire l'ordine immediatamente prima e immediatamente dopo il cambio come casi di test separati.",
      "explanation": "È più facile individuare su quale lato del confine si è verificato l'errore."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-testing-004",
  "objectiveId": "test-design",
  "prompt": "Un tester di un sito di e-commerce verifica una modifica all'API degli ordini, in cui le spese di spedizione cambiano a mezzanotte, ora del Giappone. Anche dopo la modifica, vuole poter riprodurre le spese di spedizione ordinando lo stesso prodotto alle 23:59:59 e alle 00:00:01 del giorno successivo. Scegliere due progettazioni dei test errate.",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "test-design",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Linee guida AWS per l’integrazione continua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Test riproducibili",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
