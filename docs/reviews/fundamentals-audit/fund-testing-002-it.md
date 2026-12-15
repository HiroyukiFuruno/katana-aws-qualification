## fund-testing-002
- locale: it
- revision: 3
- correct: B
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: 45115abae8cbb4df1b854b5bcc1d8e5f35ee6703ff4a75daa7af98d16cf88f46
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
- condition-change: 条件変更: 決済APIや通貨を変えても単体成功だけで外部受理を判断せず、結合で要求/応答を確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Fissare il prezzo del prodotto e le condizioni dello sconto usati nel test E2E e verificare con un test unitario l'importo scontato calcolato dal servizio ordini.",
      "explanation": "Il calcolo interno del servizio ordini può essere verificato separatamente dall'elaborazione del pagamento."
    },
    {
      "id": "B",
      "text": "Quando il test unitario del calcolo dello sconto ha esito positivo, ritenere che il servizio pagamenti abbia accettato la richiesta del servizio ordini.",
      "explanation": "Il solo risultato del calcolo non mostra se la comunicazione tramite API ha avuto successo."
    },
    {
      "id": "C",
      "text": "Usare l'ambiente di verifica del servizio pagamenti e controllare con un test di integrazione l'importo e la valuta inviati dal servizio ordini all'API di pagamento, insieme alla risposta restituita dall'API.",
      "explanation": "In questo modo è possibile cercare la causa concentrandosi sul confine tra servizio ordini e servizio pagamenti."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-002",
  "objectiveId": "test-levels",
  "prompt": "Uno sviluppatore di un sito di e-commerce ha eseguito un test E2E che completa un ordine usando uno sconto. La schermata ha mostrato un errore di pagamento, ma non è stato possibile confermare se anche l'importo fatturato dopo lo sconto fosse corretto. Scegliere una misura inappropriata per separare il calcolo dello sconto dall'integrazione dei pagamenti.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "test-levels",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Strategia di test AWS",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/strategy-migration-connect/tech-foundation.html"
  },
  "title": "Diagnosi degli errori E2E",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
