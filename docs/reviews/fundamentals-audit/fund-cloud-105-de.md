## fund-cloud-105
- locale: de
- revision: 3
- correct: C
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: ae07fb4b8daee54f2ddafe75e63c064883843c3d615cc567bedd90b63b038821
- source URLs: https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display URL: https://aws.amazon.com/compliance/shared-responsibility-model/
- display sources: https://aws.amazon.com/compliance/shared-responsibility-model/=>https://aws.amazon.com/compliance/shared-responsibility-model/
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: EC2から別計算サービスへ変えても、OS等の管理範囲はサービスに応じて再確認し、全責任移転とはしない。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "category": "クラウド概念",
  "choices": [
    {
      "id": "A",
      "text": "Der Nutzer plant das Update und prüft die Funktion der Anwendung.",
      "explanation": "Das Gastbetriebssystem wird vom Nutzer verwaltet."
    },
    {
      "id": "B",
      "text": "Sicherheitsmaßnahmen für physische Einrichtungen und Updates des Gastbetriebssystems gehören zu verschiedenen Verantwortungsebenen.",
      "explanation": "AWS verwaltet die physische Infrastruktur, der Nutzer das Gastbetriebssystem."
    },
    {
      "id": "C",
      "text": "Da EC2 auf AWS läuft, kann man Updates des Gastbetriebssystems AWS überlassen.",
      "explanation": "Die Organisation, die EC2 nutzt, muss Sicherheitsupdates des Gastbetriebssystems planen und anwenden."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-cloud-105",
  "objectiveId": "cloud-2",
  "prompt": "Ein Anwendungsbetreiber entscheidet, dass das von der Organisation verwaltete EC2-Gastbetriebssystem ein Sicherheitsupdate benötigt. Wählen Sie unter der geteilten Verantwortung mit AWS eine falsche Aussage zum Vorgehen.",
  "requiredChoices": 1,
  "revision": 3,
  "sectionId": "shared-responsibility",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "AWS: Modell der geteilten Verantwortung",
    "url": "https://aws.amazon.com/compliance/shared-responsibility-model/"
  },
  "title": "Aktualisierung des EC2-Betriebssystems",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-rebuild"
}
```
