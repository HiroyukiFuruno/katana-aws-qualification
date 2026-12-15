## fundamentals.identity-access.checkpoint.principal-role.v1
- locale: de
- revision: 2
- correct: D
- asset SHA: 7e77b44f6798bff34d6fa40087ae5f860237935a5083e0d6b867294356b0b84c
- question SHA: 5d8c264a539c02914da190711e67e7ee8a3e44f1598e9464733b26fb641e35bc
- source URLs: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display URL: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- display sources: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html=>https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、IAM認証/認可・policy評価・role・最小権限の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IAM主体、操作、resource、policy、role、temporary credentials、least privilegeの意味境界を保持。
- condition-change: 条件変更: batch時間を変えてもtrusted role assumeとtemporary credentials、必要S3操作限定を維持する。
- locale reading judgement: de は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.identity-access.checkpoint.principal-role.v1",
  "sectionId": "principal-role",
  "objectiveId": "principal-role",
  "prompt": "Ein Betriebsverantwortlicher gewährt einem unter AWS ausgeführten Batch nur für die 3 Stunden seiner Laufzeit Schreibzugriff auf S3. Wählen Sie eine Methode zur Vergabe von Berechtigungen aus, die diese Anforderung erfüllt.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "D",
      "text": "Der Batch-Principal übernimmt eine vertrauenswürdige Rolle und führt mithilfe temporärer Anmeldeinformationen nur die erforderlichen S3-Operationen aus.",
      "explanation": "Vertrauensbedingungen, Berechtigungen und Gültigkeitsdauer können getrennt werden."
    },
    {
      "id": "A",
      "text": "Allen Entwicklern dauerhafte Administratorschlüssel geben.",
      "explanation": "Das sind übermäßige und langfristig gültige gemeinsam genutzte Anmeldeinformationen."
    },
    {
      "id": "B",
      "text": "S3 für anonymen Schreibzugriff öffentlich machen.",
      "explanation": "Principal und Ziel können nicht eingeschränkt werden."
    }
  ],
  "correct": [
    "D"
  ],
  "source": {
    "label": "AWS-IAM-Rollen",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles.html"
  },
  "category": "fundamentals.identity-access",
  "revision": 2,
  "title": "Bedingungen für Principal und Rollenübernahme",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-learning"
}
```
