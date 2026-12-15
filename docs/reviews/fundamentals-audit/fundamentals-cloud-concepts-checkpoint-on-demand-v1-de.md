## fundamentals.cloud-concepts.checkpoint.on-demand.v1
- locale: de
- revision: 3
- correct: A
- asset SHA: 6057384bd8637b3d768fa625af9c20d6d427b10454d276754607befe801b2a94
- question SHA: 299347f364e7565472d4726f1338c8e022d1ed03415e9fda0b36ccfe398e124e
- source URLs: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display URL: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html
- display sources: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html=>https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html|https://aws.amazon.com/jp/ec2/pricing/on-demand/=>https://aws.amazon.com/jp/ec2/pricing/on-demand/|https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html=>https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-scheduled-scaling.html|https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html=>https://docs.aws.amazon.com/ja_jp/AWSEC2/latest/UserGuide/using-regions-availability-zones.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、クラウド利点、責任共有、Region/AZ、信頼性設計の設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: not_applicable
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。クラウド利点、責任共有、Region/AZ、信頼性の意味境界を保持。
- condition-change: 条件変更: 需要が長期間一定なら購入形態比較が必要だが、需要変動時の従量利用は初期費用を抑える選択肢になる。
- locale reading judgement: de は正本と同じ正答ID・選択条件を保持し、cloud利用、責任分担、冗長化の意味反転なし。

### Current asset content read

```json
{
  "id": "fundamentals.cloud-concepts.checkpoint.on-demand.v1",
  "sectionId": "on-demand",
  "objectiveId": "cloud-1",
  "prompt": "Ein Betriebsverantwortlicher eines Buchhaltungssystems betreibt täglich dieselbe Anzahl von On-Demand-EC2-Instanzen, um die Monatsspitze abzudecken. Im Normalbetrieb ist die Auftragsaggregation gering, am Monatsende werden jedoch genügend Instanzen benötigt. Wählen Sie eine Möglichkeit, die nutzungsabhängigen Kosten zu senken und die Aggregation fortzusetzen.",
  "selectionPolarity": "correct",
  "requiredChoices": 1,
  "choices": [
    {
      "id": "A",
      "text": "Die Auslastung im Normalbetrieb und am Monatsende messen, im Normalbetrieb nur die benötigte Anzahl betreiben und die Anzahl vor der Monatsendaggregation erhöhen.",
      "explanation": "Eine an die Auslastung des jeweiligen Zeitraums angepasste Kapazität vermeidet unnötigen Betrieb und stellt zugleich die Monatsendkapazität bereit."
    },
    {
      "id": "B",
      "text": "Auch im Normalbetrieb die am Monatsende benötigte Anzahl betreiben.",
      "explanation": "Dadurch fallen auch im Normalbetrieb weiterhin Gebühren für unnötige Instanzen an."
    },
    {
      "id": "C",
      "text": "Ohne die Auslastung zu messen alle EC2-Instanzen auf einen größeren Instanztyp umstellen.",
      "explanation": "Ein größerer Instanztyp bewertet weder die benötigte Anzahl noch die Kosten im Normalbetrieb und am Monatsende."
    },
    {
      "id": "D",
      "text": "Im Normal- und Spitzenbetrieb dieselbe Anzahl betreiben und annehmen, dass geringere CPU-Auslastung die Instanzgebühren senkt.",
      "explanation": "On-Demand-EC2-Gebühren sinken nicht allein wegen einer niedrigen CPU-Auslastung."
    }
  ],
  "correct": [
    "A"
  ],
  "source": {
    "label": "AWS: Sechs Vorteile des Cloud Computing",
    "url": "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html"
  },
  "category": "fundamentals.cloud-concepts",
  "revision": 3,
  "title": "Bei Bedarf bereitstellen und den erforderlichen Umfang neu bewerten",
  "unitId": "fundamentals.cloud-concepts",
  "version": "2026-11-learning"
}
```
