## fundamentals.testing-quality.checkpoint.test-design.v1
- locale: it
- revision: 3
- correct: A,B
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: d1369b3435fe67c18c3bc8efc3da33e6df8efa3d9baa68af69281b8c46c0ba00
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
- condition-change: 条件変更: test dataを変えても局所規則・境界・利用経路の目的を分離して設計する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.test-design.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Definire input, presupposti e valori attesi per rendere possibile la riproduzione",
  "prompt": "Uno sviluppatore esegue un test di regressione su un calcolo in cui l’aliquota fiscale cambia in base alla data di decorrenza. Seleziona due combinazioni che aumentano la riproducibilità.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "test-design",
  "sectionId": "test-design",
  "application": "apply",
  "correct": [
    "A",
    "B"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Fissare la data di decorrenza, l’aliquota fiscale, l’importo e il valore atteso",
      "explanation": "È possibile eseguirlo nuovamente nelle stesse condizioni."
    },
    {
      "id": "B",
      "text": "Fissare la tabella di corrispondenza tra l’aliquota fiscale e il valore atteso per ogni data e ora",
      "explanation": "È possibile riprodurre i rami dipendenti dall’ora."
    },
    {
      "id": "C",
      "text": "Generare il valore atteso dal risultato dell’esecuzione",
      "explanation": "Non è possibile rilevare gli errori."
    },
    {
      "id": "D",
      "text": "Non salvare gli input e i valori attesi in caso di errore",
      "explanation": "Le informazioni necessarie per la riproduzione vanno perse."
    }
  ],
  "source": {
    "label": "Guida AWS sull’integrazione continua",
    "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/mlops-checklist/continuous-integration.html"
  },
  "learning": {
    "reason": "È possibile eseguirlo nuovamente nelle stesse condizioni. È possibile riprodurre i rami dipendenti dall’ora.",
    "concept": "Input riproducibili"
  }
}
```
