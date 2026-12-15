## fund-observe-108
- locale: de
- revision: 2
- correct: B
- asset SHA: 33bd8cdd195fb40784a7d014e69678f78c32f09e25eeea1179ce68d5ac1bfd28
- question SHA: f30fbeb239e310f4b74f1007f55f20585a5fff6ef0684e8d34bca484ab8dccc8
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html=>https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: SLO対象を変えてもobjectiveとservice-level indicatorを混同しない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "Untersuchen, ob keine Bestellanforderungen eingegangen sind oder der Messprozess angehalten wurde",
      "explanation": "Beide Situationen können dazu führen, dass keine Metriken abgerufen werden können."
    },
    {
      "id": "B",
      "text": "Den Zeitraum, in dem keine Metriken abgerufen werden können, als normal betrachten und die Ursache nicht prüfen",
      "explanation": "Wenn die Messung angehalten wurde, bleibt das Problem auf diese Weise unbemerkt."
    },
    {
      "id": "C",
      "text": "Die über einen anderen Pfad aggregierte Anzahl der Anforderungen und den Betriebsstatus des Messprozesses prüfen",
      "explanation": "Durch die Trennung der Beobachtungspfade lässt sich zwischen einem Zustand ohne Anforderungen und einem Zustand mit angehaltener Messung unterscheiden."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-observe-108",
  "objectiveId": "objectives",
  "prompt": "Die für die Überwachung der Erfolgsquote der Bestell-API zuständige Person stellt fest, dass Metriken in einem bestimmten Zeitraum nicht abgerufen werden können. Wählen Sie eine falsche Vorgehensweise für diesen Zeitraum aus.",
  "requiredChoices": 1,
  "revision": 2,
  "sectionId": "objectives",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon CloudWatch: Service-Level-Ziele (SLO)",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonCloudWatch/latest/monitoring/CloudWatch-ServiceLevelObjectives.html"
  },
  "title": "Zeiträume, in denen keine Metriken abgerufen werden können",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
