## fundamentals.data-protection.checkpoint.secrets.v1
- locale: de
- revision: 2
- correct: D
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: 6fb8197b3b06933b1564865f30cae06cf21e1515b94056a5ee02aab5d7f9049a
- source URLs: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display URL: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- display sources: https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html=>https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、保存時/転送中暗号化、KMS policy、backup復元、Secrets Managerの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもSecrets Managerへ移し取得主体を限定し、ログから値を除く。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "unitId": "fundamentals.data-protection",
  "id": "fundamentals.data-protection.checkpoint.secrets.v1",
  "revision": 2,
  "category": "fundamentals.data-protection",
  "version": "2026-11-learning",
  "title": "Speicherung, Abruf und Anzeige von Geheimnissen trennen",
  "prompt": "Ein Betriebsadministrator hat im Quellcode und in den Fehlerprotokollen ein Token für eine externe API gefunden, die von einer Bestellanwendung verwendet wird. Wählen Sie eine Maßnahme zur Verbesserung der Geheimnisverwaltung aus.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "objectiveId": "secrets",
  "sectionId": "secrets",
  "application": "apply",
  "correct": [
    "D"
  ],
  "choices": [
    {
      "id": "A",
      "text": "Die Protokolle zur Überwachung für alle öffentlich machen",
      "explanation": "Dadurch wird der Umfang des Datenlecks vergrößert."
    },
    {
      "id": "B",
      "text": "Es in eine andere Quelldatei verschieben",
      "explanation": "Das Problem mit dem Klartext bleibt bestehen."
    },
    {
      "id": "C",
      "text": "Die Ausführungsrolle zu einer Administratorrolle machen",
      "explanation": "Dadurch werden die Probleme bei der Speicherung und Anzeige nicht gelöst."
    },
    {
      "id": "D",
      "text": "Es zu Secrets Manager verschieben, die zur Abrufung berechtigten Identitäten einschränken und den Wert aus den Protokollen entfernen",
      "explanation": "Dadurch werden Speicherung, Abruf und Anzeige getrennt."
    }
  ],
  "source": {
    "label": "AWS Secrets Manager-Benutzerhandbuch",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "learning": {
    "reason": "Dadurch werden Speicherung, Abruf und Anzeige getrennt.",
    "concept": "Geheimnisse"
  }
}
```
