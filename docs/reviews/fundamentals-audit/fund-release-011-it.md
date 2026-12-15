## fund-release-011
- locale: it
- revision: 3
- correct: B
- asset SHA: f7f52987666ec5bcdf22922eb3c0ccd3c14f63c43945e0bdb47f866b16029da3
- question SHA: 22864d86feda391a8d7f50d52fb6a743ef433e014261ae6b22965718f0cf9c00
- source URLs: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display URL: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- display sources: https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html=>https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200を確認し、ECS deployment、CodeDeploy rollback/traffic、RDS snapshot、blue/green schemaの直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。deployment strategy、rollback、snapshot、schema compatibilityの意味境界を保持。
- condition-change: 条件変更: deployment/rollback/database条件を変えても、traffic切替・health・snapshot・backward compatibilityを分離して確認する。
- locale reading judgement: it は正本と同じ正答ID・選択条件を保持し、blue/green・rollback・schemaの意味反転なし。

### Current asset content read

```json
{
  "category": "デプロイ復旧",
  "choices": [
    {
      "id": "A",
      "text": "Individuare gli ordini accettati nel database originale dopo le 09:00.",
      "explanation": "Permette di conoscere la differenza tra lo stato della destinazione ripristinata e gli ordini accettati dopo il ripristino."
    },
    {
      "id": "B",
      "text": "Supporre che, poiché il ripristino è completato, anche tutti gli ordini successivi alle 09:00 siano nel database ripristinato.",
      "explanation": "È stato ripristinato lo snapshot delle 09:00; gli ordini accettati dopo quel momento non sono inclusi."
    },
    {
      "id": "C",
      "text": "Prima del passaggio, confrontare gli ordini nei database originale e ripristinato e decidere le differenze da applicare e la procedura.",
      "explanation": "In questo modo gli ordini già accettati potranno essere gestiti anche dopo il passaggio."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-release-011",
  "objectiveId": "release-4",
  "prompt": "Il responsabile operativo del servizio ordini ha ripristinato in un altro database uno snapshot del database risalente alle 09:00. Il servizio originale ha continuato ad accettare ordini dopo le 09:00 e il passaggio al database ripristinato non è ancora avvenuto. Quale decisione è errata per effettuare il passaggio senza perdere gli ordini accettati?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "database-recovery",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Ripristino da uno snapshot di Amazon RDS",
    "url": "https://docs.aws.amazon.com/ja_jp/AmazonRDS/latest/UserGuide/USER_RestoreFromSnapshot.html"
  },
  "title": "Ordini effettuati dopo il backup",
  "unitId": "fundamentals.release-rollback",
  "version": "2026-11"
}
```
