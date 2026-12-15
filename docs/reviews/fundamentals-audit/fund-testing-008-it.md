## fund-testing-008
- locale: it
- revision: 2
- correct: B,D
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: 1ae860f7b0853eb5ded6ec19e442b3d9976ea87243ef126042f505570a947b9d
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: suiteを分割してもテスト結果を統合し、失敗を欠落させない。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Far fallire il quality gate, arrestare la distribuzione verso l’ambiente successivo e salvare il report di CodeBuild.",
      "explanation": "Quando un controllo obbligatorio fallisce o una soglia non viene raggiunta, la risposta corretta è arrestare le fasi successive e conservare le evidenze."
    },
    {
      "id": "B",
      "text": "Abbassare la soglia di copertura solo questa volta per rispettare il programma di rilascio.",
      "explanation": "È errato. Abbassare lo standard per adattarlo al risultato vanifica lo scopo del quality gate."
    },
    {
      "id": "C",
      "text": "Esaminare i report di test specificati in reports nel file buildspec di CodeBuild e verificare il commit di destinazione e l’ambiente di esecuzione.",
      "explanation": "Associare i report alle condizioni di esecuzione consente di analizzare i tassi di errore e le tendenze delle cause."
    },
    {
      "id": "D",
      "text": "Eliminare il report non riuscito e usare solo una nuova esecuzione come prova del successo.",
      "explanation": "È errato. Eliminando il report dell’errore si perde la base per analizzare la causa e convalidare la nuova esecuzione."
    },
    {
      "id": "E",
      "text": "Dopo aver corretto la causa, eseguire nuovamente con le stesse condizioni obbligatorie.",
      "explanation": "Mantenere le condizioni definite rende la decisione riproducibile."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-testing-008",
  "objectiveId": "quality-gates",
  "prompt": "Il responsabile del rilascio ha rilevato in CodeBuild il fallimento di un test di integrazione obbligatorio e una copertura insufficiente. Seleziona due azioni errate prima della distribuzione in produzione.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "quality-gates",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Report dei test in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Gestione dei report di CodeBuild",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
