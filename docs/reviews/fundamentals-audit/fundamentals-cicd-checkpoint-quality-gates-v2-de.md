## fundamentals.cicd.checkpoint.quality-gates.v2
- locale: de
- revision: 2
- correct: A
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: 8f19676a2d14fdb3572167fdfd5cacc65563e709c413e9a931a52597c008300c
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: gate条件を変えても失敗を無視せずpipelineを停止/記録する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.cicd",
  "id": "fundamentals.cicd.checkpoint.quality-gates.v2",
  "revision": 2,
  "category": "fundamentals.cicd",
  "version": "2026-11-learning",
  "title": "Bedingungen für den Übergang zur nächsten Phase festlegen",
  "prompt": "Der Release-Verantwortliche hat bestätigt, dass die erforderlichen Tests in der Validierungsumgebung die Bestehenskriterien nicht erfüllt haben. Wählen Sie eine anschließend auszuführende Maßnahme aus.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "cicd-4",
  "sectionId": "quality-gates",
  "application": "judgment",
  "correct": [
    "A"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Die Bereitstellung in die nächste Umgebung stoppen, die funktionierende Version beibehalten und die Ursache untersuchen.",
      "explanation": "Ein Quality Gate ist eine Stopbedingung, die verhindert, dass Artefakte, die die Anforderungen nicht erfüllen, in spätere Phasen gelangen."
    },
    {
      "id": "B",
      "text": "Die Bereitstellung in die Produktion fortsetzen, weil der geplante Zeitpunkt erreicht ist.",
      "explanation": "Damit werden die nicht erfüllten Bedingungen ignoriert."
    },
    {
      "id": "C",
      "text": "Die Kriterien senken, ohne eine Prüfspur zu hinterlassen.",
      "explanation": "Das ist kein reproduzierbarer Betrieb."
    }
  ],
  "source": {
    "label": "AWS CodePipeline stages",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/pipelines.html"
  },
  "learning": {
    "reason": "Wenn das Quality Gate nicht erfüllt ist, stoppen und untersuchen.",
    "concept": "Quality Gates"
  }
}
```
