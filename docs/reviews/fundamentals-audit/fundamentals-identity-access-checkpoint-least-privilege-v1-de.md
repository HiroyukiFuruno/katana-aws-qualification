## fundamentals.identity-access.checkpoint.least-privilege.v1
- locale: de
- revision: 2
- correct: D,A
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: a13afeff03af92c51cea8b3ee27d477da436fa959cac1a0af5f193b43aa93c9b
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
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 入出力prefixやactionを変えてもexecution roleと必要範囲だけを許可し全AWS adminにはしない.
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.least-privilege.v1",
  "sectionId": "least-privilege",
  "objectiveId": "least-privilege",
  "prompt": "Ein Entwickler schränkt die Berechtigungen einer Lambda-Funktion ein, die Bilder aus einem Eingabepräfix in S3 liest und verarbeitete Ergebnisse in ein Ausgabepräfix schreibt. Wählen Sie zwei geeignete Vorgehensweisen aus.",
  "selectionPolarity": "correct",
  "requiredChoices": 2,
  "choices": [
    {
      "id": "D",
      "text": "Nur die erforderlichen Präfixe und Aktionen zulassen",
      "explanation": "Die Zielressourcen und Vorgänge auf den erforderlichen Umfang beschränken."
    },
    {
      "id": "A",
      "text": "Temporäre Anmeldeinformationen der Ausführungsrolle verwenden",
      "explanation": "Dadurch wird die Verteilung langfristiger Schlüssel vermieden."
    },
    {
      "id": "B",
      "text": "Administrationsberechtigungen für alle AWS-Services erteilen",
      "explanation": "Dies sind übermäßige Berechtigungen, die über die Anforderungen hinausgehen."
    }
  ],
  "correct": [
    "D",
    "A"
  ],
  "source": {
    "label": "Bewährte IAM-Verfahren",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Geringste Berechtigungen und kurzlebige Anmeldeinformationen",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
