## fund-cicd-003
- locale: de
- revision: 4
- correct: B,D
- asset SHA: ef8dc61aefe77defd12d84c9fa6fb121c308deecbac5c0d05ffbc8c450204f5d
- question SHA: eab977f3eb9f9b9c11211c982317b0d2bc71dc72e1b2b63c460cbfc020fdb9a9
- source URLs: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html|https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_dev_integ_test_val_chg.html
- AWS URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display URL: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- display sources: https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html=>https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、CodePipeline stages/approvals/artifacts/pipelinesとCodeDeploy deployment configurationの設問事実を支持する。 AWS補助資料本文でCI/CDの変更テスト・pipeline structure・artifact integrity/tag mutabilityの直接事実を確認し、設問固有の適用推論と区別。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。pipeline stage、approval、artifact、execution、deployment configurationの意味境界を保持。
- condition-change: 条件変更: approvalやrollback条件を変えてもproduction promotion前の品質/承認境界を維持する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、pipeline実行・承認・成果物・deploymentの意味反転なし。

### Current asset content read

```json
{
  "category": "CI/CD",
  "choices": [
    {
      "id": "A",
      "text": "Da die CI erfolgreich war, in die Produktion bereitstellen, ohne den Überwachungsplan oder das nächste Qualitäts-Gate zu prüfen.",
      "explanation": "Der Erfolg der CI allein garantiert nicht die Sicherheit in der Produktion; die Bedingungen für die nächste Bereitstellung müssen bewertet werden."
    },
    {
      "id": "B",
      "text": "Das nächste Qualitäts-Gate und die Bereitstellungsbedingungen für die Lösung bewerten, die als Kandidat die festgelegten Prüfungen bestanden hat.",
      "explanation": "CI-Ergebnisse sind Testnachweise für nachgelagerte Entscheidungen."
    },
    {
      "id": "C",
      "text": "Die Testergebnisse verwerfen und für die Produktion manuell aus demselben Quellcode neu bauen.",
      "explanation": "Dadurch geht die Zuordnung zu den Testergebnissen verloren, und das bereitzustellende Artefakt kann sich ändern."
    },
    {
      "id": "D",
      "text": "Fehlgeschlagene Prüfungen nicht nachgelagert weiterleiten, sondern Protokolle und Änderungen prüfen, den Fehler beheben und die Prüfungen erneut ausführen.",
      "explanation": "So werden Fehler frühzeitig angehalten und die Korrektur mit denselben Prüfungen verifiziert."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-cicd-003",
  "objectiveId": "cicd-1",
  "prompt": "Die für das Release verantwortliche Person verwendet die CI-Ergebnisse der Bestell-API, um zu entscheiden, ob sie in die nächste Umgebung bereitgestellt werden soll. Wählen Sie zwei geeignete Maßnahmen aus.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "continuous-integration",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS-CodePipeline-Konzepte",
    "url": "https://docs.aws.amazon.com/codepipeline/latest/userguide/concepts.html"
  },
  "title": "Nutzung von CI-Ergebnissen",
  "unitId": "fundamentals.cicd",
  "version": "2026-11-learning"
}
```
