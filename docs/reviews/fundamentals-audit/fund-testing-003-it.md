## fund-testing-003
- locale: it
- revision: 2
- correct: A,D
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: bca9a31d02988d41a2ed0565bec6219de7cfa71ae9fd51285816edd70d2c4d9a
- source URLs: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html|https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html|https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html
- AWS URL: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html
- display URL: https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html
- display sources: https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html=>https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html
- AWS reachability: original source is retained as provenance; resolver display sources were verified: ja uses the localized technical-foundation page, non-ja uses https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html; supplemental source is recorded separately.
- display resolver: original source is retained; ja resolver displays https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html, while non-ja resolver displays https://docs.aws.amazon.com/lambda/latest/dg/testing-guide.html; supplemental source is recorded separately.
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。 display resolver: original URL is retained; ja resolver displays the locale alias (data: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/encryption-best-practices/welcome.html, testing: https://docs.aws.amazon.com/ja_jp/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html), while non-ja uses the Lambda testing guide resolver alias; supplemental English source is recorded separately. 現行source resolverのlocale別表示先（ja/enを含む）と補助sourceUrlsを実通信で確認し、原source provenanceを保持したまま直接根拠の適用範囲を照合した。 現行resolverの非ja表示先を反映し、testingはLambda testing guide、database recoveryはRDS restore from snapshotの直接事実を補助根拠として確認した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: 利用経路を変えても局所規則は単体、利用者経路はE2Eに分け、E2E再実行だけへ依存しない。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Testare con un test unitario le regole di calcolo dello sconto usando input fissi.",
      "explanation": "Le regole locali possono essere verificate rapidamente con test unitari."
    },
    {
      "id": "B",
      "text": "Verificare le regole di calcolo dello sconto solo controllando se è possibile effettuare un ordine dalla schermata.",
      "explanation": "Anche se un percorso di acquisto ha esito positivo, non si può concludere che tutte le condizioni dello sconto e i valori limite siano corretti."
    },
    {
      "id": "C",
      "text": "Eliminare il test E2E dall’accesso al completamento dell’acquisto e sostituirlo solo con test unitari.",
      "explanation": "I soli test unitari non consentono di verificare il percorso dell’utente."
    },
    {
      "id": "D",
      "text": "Eseguire un test E2E dall’accesso al completamento dell’acquisto.",
      "explanation": "Ciò consente di verificare un percorso importante vicino all’esperienza dell’utente."
    },
    {
      "id": "E",
      "text": "Analizzare tutti gli errori solo rieseguendo il test E2E.",
      "explanation": "Unicamente un test E2E, che copre un ampio intervallo di possibili cause, rende più difficile restringere le discrepanze nelle regole locali o ai confini tra servizi."
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-testing-003",
  "objectiveId": "test-levels",
  "prompt": "Prima del rilascio, il team di sviluppo del servizio ordini verifica le regole di calcolo dello sconto e che gli utenti possano effettuare l’accesso e completare un acquisto. Seleziona due test appropriati per queste verifiche, rispettivamente.",
  "requiredChoices": 2,
  "revision": 2,
  "sectionId": "test-levels",
  "selectionPolarity": "correct",
  "source": {
    "label": "Strategia di test AWS",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "Progettazione dei test del percorso d’ordine",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
