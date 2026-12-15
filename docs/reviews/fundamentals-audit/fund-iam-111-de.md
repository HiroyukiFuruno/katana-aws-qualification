## fund-iam-111
- locale: de
- revision: 4
- correct: A,E
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: 8d17124343bce7c9122f8f69680bcbdaea3e94758ad795a525e0e7ed8ade6afc
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力を画像へ変えても、bucket/prefix・必要操作・temporary roleへ限定し個人keyを共有しない。
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Das Löschen in allen Buckets immer erlauben.",
      "explanation": "Ziele und Aktionen sollten auf das Notwendige begrenzt werden."
    },
    {
      "id": "B",
      "text": "Die für Eingabe und Ausgabe verwendeten S3-Buckets und Präfixe ermitteln.",
      "explanation": "Damit werden die Zielressourcen eingeschränkt."
    },
    {
      "id": "C",
      "text": "Der Auftragsrolle nur die erforderlichen Vorgänge gewähren.",
      "explanation": "Das entspricht dem Prinzip der geringsten Rechte."
    },
    {
      "id": "D",
      "text": "Eine Rolle in Betracht ziehen, die temporäre Anmeldeinformationen verwenden kann.",
      "explanation": "Dadurch wird die Verteilung langfristiger Schlüssel vermieden."
    },
    {
      "id": "E",
      "text": "Den persönlichen Zugriffsschlüssel des Entwicklers in die Auftragskonfiguration kopieren.",
      "explanation": "Das Teilen persönlicher Schlüssel beeinträchtigt Nachverfolgung und Widerruf."
    }
  ],
  "correct": [
    "A",
    "E"
  ],
  "id": "fund-iam-111",
  "objectiveId": "least-privilege",
  "prompt": "Ein Entwickler erlaubt einem CSV-Auftrag, CSV-Dateien im S3-Eingabebucket zu lesen und die Ergebnisse in den Ausgabebucket zu schreiben, und nichts weiter. Wählen Sie zwei falsche Methoden zur Vergabe von Berechtigungen aus.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Bewährte IAM-Verfahren",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "Geringste Rechte und kurzlebige Anmeldeinformationen",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
