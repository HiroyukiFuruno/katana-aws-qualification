## fund-testing-009
- locale: it
- revision: 4
- correct: A,B
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: c86cb36b11e6b92c66f6b9b723b07349fbc56abf27b12b07b2ff0f8fc0908040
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
- condition-change: 条件変更: quality gate条件を変えても成功件数だけでなく失敗/未実行を判定する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Eseguire i test di integrazione obbligatori sul commit candidato destinato alla produzione e usare il loro esito positivo per decidere il rilascio.",
      "explanation": "Usare il risultato dello stesso commit del candidato alla distribuzione permette di verificare che quel candidato abbia superato il controllo obbligatorio."
    },
    {
      "id": "B",
      "text": "Esportare i dati grezzi dei risultati dei test in Amazon S3, associare lo SHA del commit all'ID della build CodeBuild e conservarli fino all'audit di 90 giorni dopo.",
      "explanation": "Conservare il risultato associato alla build permette di tracciare anche dopo 90 giorni l'esito del controllo della modifica distribuita."
    },
    {
      "id": "C",
      "text": "Promuovere il candidato in produzione anche se i suoi test falliscono, purché il commit immediatamente precedente abbia avuto successo.",
      "explanation": "Il risultato del commit precedente non consente di verificare i requisiti del candidato."
    },
    {
      "id": "D",
      "text": "Il giorno dell'audit, consultare soltanto il report di test standard di CodeBuild.",
      "explanation": "Il report standard scade 30 giorni dopo la sua creazione."
    },
    {
      "id": "E",
      "text": "Salvare i risultati dei test, ma non associarli ad alcun commit o build.",
      "explanation": "Non è possibile risalire al candidato a cui corrisponde il risultato della verifica."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-testing-009",
  "objectiveId": "quality-gates",
  "prompt": "Un responsabile dei rilasci verifica in AWS CodeBuild un commit candidato da usare nell'ambiente di staging. Deve procedere alla produzione solo se i test di integrazione obbligatori hanno esito positivo, e dopo 90 giorni un auditor deve poter confermare quale commit ha superato la verifica. Scegliere due misure che soddisfano entrambi i requisiti.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "Report dei test in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Evidenze per le decisioni di promozione",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
