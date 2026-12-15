## fund-network-109
- locale: pt
- revision: 4
- correct: A,C
- asset SHA: 5a5e8a9edb0f56c289c9b6fe3fd49dce8ec43668ed8f6c4491831cff1d8039fd
- question SHA: 4ee64390e0ec8f72063e400ec774becf9ce22e8166f813feaea9091d578298d0
- source URLs: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- AWS URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display URL: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- display sources: https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html=>https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS/RFC公式URLはHTTP 200を確認し、security group、TCP/UDP、ACM/TLS、HTTP、証明書識別子の直接事実と設問適用推論を区別した。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。IP/port、transport、security group、ACM/TLS、HTTPの意味境界を保持。
- condition-change: 条件変更: 対象を変えてもnetwork/transport/TLS/HTTP各層の責務と公式定義を分離して確認する。
- locale reading judgement: pt は正本と同じ正答ID・選択条件を保持し、network層・transport層・TLS/HTTP層の意味反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.networking-basics",
  "choices": [
    {
      "id": "A",
      "text": "Testar novamente usando a mesma origem, o mesmo nome, a mesma porta e a mesma solicitação de antes da alteração",
      "explanation": "Correto. Isso mantém as condições de comparação uniformes e valida a hipótese."
    },
    {
      "id": "B",
      "text": "Encerrar sem registrar a observação porque houve sucesso uma vez",
      "explanation": "Isso não diferencia um sucesso acidental de uma correção permanente."
    },
    {
      "id": "C",
      "text": "Verificar se o acesso está limitado às origens e portas necessárias",
      "explanation": "Correto. Isso confirma que a correção não criou uma nova exposição excessiva."
    },
    {
      "id": "D",
      "text": "Permitir permanentemente todas as portas porque há receio de falha",
      "explanation": "Isso elimina o privilégio mínimo e torna incerta a causa do incidente."
    }
  ],
  "correct": [
    "A",
    "C"
  ],
  "id": "fund-network-109",
  "objectiveId": "ip-port",
  "prompt": "A equipe de operações alterou o grupo de segurança para que a instância EC2 do site de pedidos possa ser acessada na porta 443 a partir da origem de monitoramento interna. Selecione duas maneiras de verificar o efeito da alteração e o escopo permitido.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "ip-port",
  "selectionPolarity": "correct",
  "source": {
    "label": "Configurar regras de grupos de segurança",
    "url": "https://docs.aws.amazon.com/vpc/latest/userguide/working-with-security-group-rules.html"
  },
  "title": "Validação da correção",
  "unitId": "fundamentals.networking-basics",
  "version": "2026-11-rebuild"
}
```
