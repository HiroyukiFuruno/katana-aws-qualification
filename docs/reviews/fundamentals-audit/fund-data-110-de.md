## fund-data-110
- locale: de
- revision: 3
- correct: B
- asset SHA: 31d1ea69dd7955a6128dc75dc0e79d8760b18820b54012fff61b8565dfe85bbc
- question SHA: 23fdb25cdffceba0f41e27f6edfe290202fdc52d66e0f06c901f213e82614505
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
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。暗号化/KMS、復元、Secrets Managerの意味境界を保持。
- condition-change: 条件変更: secret用途を変えてもsource codeのtokenを失効・交換しSecrets Managerからruntime取得する。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、転送中/保存時暗号化、key policy、restore、secret取得の意味反転なし。

### Current asset content read

```json
{
  "category": "データ保護",
  "choices": [
    {
      "id": "A",
      "text": "Das Token ist in Secrets Manager gespeichert und die Anwendung ruft es über eine Ausführungsrolle ab.",
      "explanation": "Code und Geheimnis werden getrennt und der Abrufbereich über die Rolle gesteuert."
    },
    {
      "id": "B",
      "text": "Das Token steht als Klartextkonstante im Quellcode und auch in der Änderungshistorie des Repositorys.",
      "explanation": "Personen mit Zugriff auf die Historie könnten das Token erhalten haben. Es muss beim Aussteller widerrufen und durch ein neues ersetzt werden; dieses wird in Secrets Manager gespeichert und per Ausführungsrolle abgerufen."
    },
    {
      "id": "C",
      "text": "Beim Protokollieren von API-Fehlern wird das Feld für das Token selbst weggelassen.",
      "explanation": "Erforderliche Diagnoseinformationen bleiben erhalten, während ein Token-Leak über Logs verhindert wird."
    }
  ],
  "correct": [
    "B"
  ],
  "id": "fund-data-110",
  "objectiveId": "secrets",
  "prompt": "Ein Betreiber prüft eine Bestellanwendung, die ein Token für eine externe API verwendet. Welche Stelle muss zur sicheren Verwaltung des Tokens zuerst korrigiert werden?",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "secrets",
  "selectionPolarity": "correct",
  "source": {
    "label": "AWS Secrets Manager-Benutzerhandbuch",
    "url": "https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html"
  },
  "title": "Speichern von Secrets",
  "unitId": "fundamentals.data-protection",
  "version": "2026-11-learning"
}
```
