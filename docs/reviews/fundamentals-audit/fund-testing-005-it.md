## fund-testing-005
- locale: it
- revision: 2
- correct: B
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: 28d7da138fa411f6373945f7303be167518aebe60025ba48c69eb541532c9a7b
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
- condition-change: 条件変更: テスト失敗時も結果を隠さず、品質ゲートと原因追跡可能なレポートを維持する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Salvare l’importo comprensivo di imposte dopo l’esecuzione come valore atteso per l’esecuzione successiva.",
      "explanation": "Se il valore atteso viene creato dal risultato effettivo, non è possibile rilevare i difetti di calcolo."
    },
    {
      "id": "B",
      "text": "Fissare in base alla specifica la data e l’ora di applicazione, l’aliquota fiscale, l’importo al netto delle imposte e l’importo atteso comprensivo di imposte.",
      "explanation": "Fissare in anticipo gli input che includono l’orario e il valore atteso consente di eseguire nuovamente il test alle stesse condizioni."
    },
    {
      "id": "C",
      "text": "Integrare il caso della data e dell’ora limite nei valori normali e verificare un solo caso.",
      "explanation": "Il limite in cui cambia l’aliquota fiscale deve essere verificato come caso separato."
    },
    {
      "id": "D",
      "text": "Non registrare l’input e il risultato effettivo in caso di errore, ma aggiornare solo l’orario ed eseguire nuovamente.",
      "explanation": "In questo modo si perdono le prove necessarie per riprodurre le condizioni e indagare sulla causa."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-testing-005",
  "objectiveId": "test-design",
  "prompt": "Uno sviluppatore convalida i calcoli degli ordini che includono la data e l’ora in cui cambia l’aliquota fiscale. Seleziona un metodo corretto per rendere il test riproducibile.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "test-design",
  "selectionPolarity": "correct",
  "source": {
    "label": "Guida AWS sull’integrazione continua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "title": "Test di una modifica dell’aliquota fiscale",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
