## fundamentals.testing-quality.checkpoint.quality-gates.v1
- locale: ja
- revision: 3
- correct: A,C
- asset SHA: fb7d92fdc3e2006e95e07e2f980a6de1b73ea72f748ddc644029bd568843fb91
- question SHA: 880d47605e3bcc03a30bf67eb177b3e8fa42e33a321191254b7b30ccd192494f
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
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.testing-quality",
  "id": "fundamentals.testing-quality.checkpoint.quality-gates.v1",
  "revision": 3,
  "category": "fundamentals.testing-quality",
  "version": "2026-11-learning",
  "title": "テストの結果を次に進む条件に使う",
  "prompt": "リリース担当者は、必須の型検査と結合テストを含む品質ゲートで本番への配布を判断します。停止条件を2つ選んでください。",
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
      "text": "必須の結合テストが1件失敗する",
      "explanation": "必須検査の失敗は停止条件です。"
    },
    {
      "id": "B",
      "text": "任意の説明文の表現が少し違う",
      "explanation": "明示された必須条件ではありません。"
    },
    {
      "id": "C",
      "text": "必須の型検査が失敗し、レポートが保存される",
      "explanation": "不合格と証跡を確認して停止します。"
    },
    {
      "id": "D",
      "text": "全テスト成功なので成果物の識別を省く",
      "explanation": "テスト成功と成果物の同一性は別条件です。"
    }
  ],
  "source": {
    "label": "Test reports in AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "learning": {
    "reason": "必須検査の失敗は停止条件です。 不合格と証跡を確認して停止します。",
    "concept": "必須品質ゲート"
  }
}
```
