## fund-iam-105
- locale: de
- revision: 4
- correct: C
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: f22e34e2a9f6f8d90bd0161ff57be4d22746c41f65c25b319517ab70b5ebae7d
- source URLs: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display URL: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- display sources: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html=>https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: 必要API/resourceを変えてもexecution roleと最小権限を使い、長期access keyをsourceへ埋め込まない。
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Ordnen Sie EC2 eine Rolle zu, die nur die erforderlichen S3-Operationen besitzt.",
      "explanation": "Dadurch erhält der ausführende Agent die mindestens erforderlichen Berechtigungen."
    },
    {
      "id": "B",
      "text": "Die Anwendung ruft temporäre Anmeldeinformationen aus der Rolle ab und verwendet sie.",
      "explanation": "So können AWS-Operationen ausgeführt werden, ohne langfristige Schlüssel zu verteilen."
    },
    {
      "id": "C",
      "text": "Schreiben Sie einen langfristigen Zugriffsschlüssel direkt in den Quellcode.",
      "explanation": "Dies sollte wegen des Risikos eines Schlüsselverlusts und des Aufwands für die Verwaltung des Widerrufs von Anmeldeinformationen vermieden werden."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-iam-105",
  "objectiveId": "principal-role",
  "prompt": "Eine Anwendung auf EC2 schreibt Ergebnisse in ein bestimmtes Präfix eines S3-Buckets. Wählen Sie eine falsche Methode zur Vergabe von Berechtigungen aus.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "IAM-Rollen für EC2",
    "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html"
  },
  "title": "Prinzipale und Bedingungen für die Rollenübernahme",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
