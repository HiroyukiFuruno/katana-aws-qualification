## fund-iam-112
- locale: de
- revision: 4
- correct: C,D
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: 71ec22657f3559056c1b3454c806334ddab8443cb45311e76d21b90be3ce1368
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
- condition-change: 条件変更: 業務を変えても保存主体と監査参照主体を分離し、主体/action/resource別に権限を限定する。
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Die vom Prozess ausgeführten Aktionen und die Zielressourcen ermitteln.",
      "explanation": "Das bildet die Grundlage für die erforderlichen Berechtigungen."
    },
    {
      "id": "B",
      "text": "Rollen nach Ausführungs-Principal trennen.",
      "explanation": "Damit werden Principals getrennt und können nachverfolgt werden."
    },
    {
      "id": "C",
      "text": "Zur Vermeidung einer Fehleruntersuchung alle Vorgänge erlauben.",
      "explanation": "Übermäßige Berechtigungen vergrößern den Auswirkungsbereich."
    },
    {
      "id": "D",
      "text": "Einen langfristigen Schlüssel ohne Ablaufdatum in der gemeinsamen Konfiguration ablegen.",
      "explanation": "Das führt bei einem Schlüsselverlust zu Problemen hinsichtlich der Auswirkungen und der Verwaltung des Widerrufs."
    },
    {
      "id": "E",
      "text": "Den tatsächlichen Zugriff einschließlich Deny und der Bedingungen überprüfen.",
      "explanation": "Damit werden die effektiven Berechtigungen bestätigt."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-iam-112",
  "objectiveId": "least-privilege",
  "prompt": "Ein Entwickler, der die Kaufabwicklung ergänzt, führt einen Prozess zum Speichern von Bestellinformationen und einen Prüfprozess zum Abrufen der Bestellinhalte getrennt aus. Wählen Sie beim Entwurf der Berechtigungen für beide zwei falsche Richtlinien aus.",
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
