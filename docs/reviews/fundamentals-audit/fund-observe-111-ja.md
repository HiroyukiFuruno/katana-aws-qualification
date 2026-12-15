## fund-observe-111
- locale: ja
- revision: 3
- correct: A,D
- asset SHA: b14092bb44a8bf5f8dc0f6665126d04161b2fb0622cfaf02a2af2d8ba2fbddd1
- question SHA: 96c7a46e8c00aadd7efc10a1c2c018b27a681c8124f11d68d3ea06a2175edf19
- source URLs: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display URL: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- display sources: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html=>https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、metrics/statistics、SLO、observability、X-Ray、RDS Proxy monitoringの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。metrics/statistics、SLO、signals、traces、RDS monitoringの意味境界を保持。
- condition-change: 条件変更: RDS Proxy metricを変えてもCloudWatch metricのdimension/statisticを確認する。
- locale reading judgement: ja は正本と同じ正答ID・選択条件を保持し、観測signal・統計・SLO・traceの意味反転なし。

### Current asset content read

```json
{
  "category": "監視と改善",
  "choices": [
    {
      "id": "A",
      "text": "CPU使用率が下がったことだけで、利用者の待ち時間も短くなったと判断する",
      "explanation": "利用者が待った時間とエラー率を計測して、実際の影響を確認します。"
    },
    {
      "id": "B",
      "text": "変更前後で、対象操作、集計期間の長さ、負荷を揃えて応答時間とエラー率を比較する",
      "explanation": "比較条件を揃えると、変更の影響を調べやすくなります。"
    },
    {
      "id": "C",
      "text": "RDS Proxy の DatabaseConnectionsBorrowLatency を変更前後で比較し、プロキシがデータベース接続を取得する時間が短くなったかを調べる。",
      "explanation": "このメトリクスは、RDS Proxy がデータベース接続を取得するまでにかかった時間をマイクロ秒で示します。注文 API の応答時間は別に測定します。"
    },
    {
      "id": "D",
      "text": "接続待ちと応答の遅れが同時に起きたことだけを根拠に、全環境の設定を一度に変える",
      "explanation": "同時変化だけで原因は確定できません。一部の環境で検証すれば影響を抑えられます。"
    },
    {
      "id": "E",
      "text": "変更の条件、結果、まだ分からない点を記録する",
      "explanation": "後から判断の根拠を確認でき、次の調査でも同じ条件を再現できます。"
    }
  ],
  "correct": [
    "A",
    "D"
  ],
  "id": "fund-observe-111",
  "objectiveId": "improvement",
  "prompt": "注文APIはAmazon RDS Proxyを経由してAmazon RDS for PostgreSQLに接続しています。注文確定が遅くなり、運用担当者はRDS Proxyがデータベース接続を貸し出すまでの待ち時間を疑っています。RDS Proxyの接続プール設定を一部環境で変更する場合、効果の確認方法として誤っているものを2つ選んでください。",
  "requiredChoices": 2,
  "revision": 3,
  "sectionId": "improvement",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Amazon RDS Proxy metrics",
    "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.monitoring.html"
  },
  "title": "データベース接続プールの検証",
  "unitId": "fundamentals.observability",
  "version": "2026-11-learning"
}
```
