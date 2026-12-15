## fund-iam-110
- locale: de
- revision: 4
- correct: B,D
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: 2fa06f5107d4fe3680653f1e31edb935de4dda717594296489a8943b2919cd21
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
- condition-change: 条件変更: CSVの頻度やprefixを変えても、必要action/resourceへの最小権限と共有長期key回避は維持する。
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Die erforderlichen Aktionen sowie die Eingabe- und Ausgaberessourcen konkretisieren.",
      "explanation": "Damit werden die Anforderungen in Berechtigungen umgesetzt."
    },
    {
      "id": "B",
      "text": "Zur Funktionsprüfung Administratorberechtigungen für alle Ressourcen gewähren.",
      "explanation": "Damit werden mehr Berechtigungen als erforderlich gewährt."
    },
    {
      "id": "C",
      "text": "Dem Principal des Auftrags nur die erforderlichen Rollen zuweisen.",
      "explanation": "Damit werden Berechtigungen nach Principal getrennt."
    },
    {
      "id": "D",
      "text": "Einen einzigen langfristigen Zugriffsschlüssel mit allen Personen und allen Anwendungen gemeinsam nutzen.",
      "explanation": "Der Principal kann weder nachverfolgt noch der Schlüssel widerrufen werden."
    },
    {
      "id": "E",
      "text": "Die Berechtigungen anhand der tatsächlichen Nutzung überprüfen.",
      "explanation": "Nicht verwendete Berechtigungen können reduziert werden."
    }
  ],
  "correct": [
    "B",
    "D"
  ],
  "id": "fund-iam-110",
  "objectiveId": "least-privilege",
  "prompt": "Ein Betriebsadministrator konfiguriert einen täglich ausgeführten CSV-Auftragsimport so, dass der Auftrag Dateien aus dem Eingabeort lesen und nur die Verarbeitungsergebnisse schreiben kann. Wählen Sie zwei Optionen aus, die als Design nach dem Prinzip der geringsten Rechte falsch sind.",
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
