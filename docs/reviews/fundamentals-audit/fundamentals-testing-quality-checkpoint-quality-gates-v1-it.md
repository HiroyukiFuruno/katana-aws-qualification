## fundamentals.testing-quality.checkpoint.quality-gates.v1
- locale: it
- revision: 3
- correct: A,C
- asset SHA: 7390c6db3bc298f924336b70e81145de98b76a20400be808354a3b3fa1eb32e1
- question SHA: 26ca192f9f2ef2f867b0a0e470bc6baeae8a47844cf7daed6461786a46642ae8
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: gate閾値を変えても失敗を無視せず、reportに基づき合否判定する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.quality-gates.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "Usare i risultati dei test come condizioni per passare alla fase successiva",
  "prompt": "Un responsabile del rilascio decide se distribuire in produzione usando gate di qualità che includono controlli dei tipi e test di integrazione obbligatori. Seleziona due condizioni di arresto.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "objectiveId": "quality-gates",
  "sectionId": "quality-gates",
  "application": "apply",
  "correct": [
    "A",
    "C"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Un test di integrazione obbligatorio non riesce",
      "explanation": "Il fallimento di un controllo obbligatorio è una condizione di arresto."
    },
    {
      "id": "B",
      "text": "La formulazione di una descrizione facoltativa è leggermente diversa",
      "explanation": "Non è una condizione obbligatoria esplicitamente indicata."
    },
    {
      "id": "C",
      "text": "Un controllo dei tipi obbligatorio non riesce e il report viene salvato",
      "explanation": "Arrestarsi dopo aver confermato il fallimento e le evidenze."
    },
    {
      "id": "D",
      "text": "Omettere l’identificazione dell’artefatto perché tutti i test hanno avuto esito positivo",
      "explanation": "Il successo dei test e l’identità dell’artefatto sono condizioni distinte."
    }
  ],
  "source": {
    "label": "Report dei test in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "learning": {
    "reason": "Il fallimento di un controllo obbligatorio è una condizione di arresto. Arrestarsi dopo aver confermato il fallimento e le evidenze.",
    "concept": "Gate di qualità obbligatori"
  }
}
```
