## fund-iam-112
- locale: es
- revision: 4
- correct: C,D
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: d63e6c509015696b2933ac06128d0c38ba50b6f13bd0fb1696190914318da42f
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
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Identificar las acciones que realiza el proceso y los recursos de destino.",
      "explanation": "Esto proporciona la base para los permisos necesarios."
    },
    {
      "id": "B",
      "text": "Separar los roles según el principal de ejecución.",
      "explanation": "Esto separa los principales y permite realizar su seguimiento."
    },
    {
      "id": "C",
      "text": "Permitir todas las operaciones para evitar investigar los fallos.",
      "explanation": "Los permisos excesivos amplían el alcance del impacto."
    },
    {
      "id": "D",
      "text": "Colocar una clave de larga duración sin fecha de vencimiento en la configuración compartida.",
      "explanation": "Esto genera problemas por el impacto de una filtración y por la gestión de la revocación."
    },
    {
      "id": "E",
      "text": "Verificar el acceso real, incluidos Deny y las condiciones.",
      "explanation": "Esto confirma los permisos efectivos."
    }
  ],
  "correct": [
    "C",
    "D"
  ],
  "id": "fund-iam-112",
  "objectiveId": "least-privilege",
  "prompt": "Un desarrollador que añade el procesamiento de compras ejecuta por separado un proceso que almacena la información del pedido y un proceso de auditoría que consulta el contenido del pedido. Al diseñar los permisos para ambos, seleccione dos políticas incorrectas.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "least-privilege",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Prácticas recomendadas de IAM",
    "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html"
  },
  "title": "Mínimo privilegio y credenciales de corta duración",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
