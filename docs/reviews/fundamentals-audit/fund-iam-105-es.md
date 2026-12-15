## fund-iam-105
- locale: es
- revision: 4
- correct: C
- asset SHA: f9ee06c35d86fdf63a1adba612a21d3e1a8c002ccddcce2ebf4e80018facecac
- question SHA: a77875af424859a456855d962e3b6c1293851829321aa69fa78786371204fe44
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
- locale reading judgement: es は正本と同じ正答ID・選択条件・IAM権限評価の意味を保持し、認証/認可・Allow/Deny・temporary/long-term credentialsの反転なし。

### Current asset content read

```json
{
  "category": "fundamentals.identity-access",
  "choices": [
    {
      "id": "A",
      "text": "Asocie a EC2 un rol que tenga únicamente las operaciones de S3 necesarias.",
      "explanation": "Esto concede a la entidad principal de ejecución los permisos mínimos necesarios."
    },
    {
      "id": "B",
      "text": "La aplicación obtiene y utiliza credenciales temporales del rol.",
      "explanation": "Así puede realizar operaciones de AWS sin distribuir claves a largo plazo."
    },
    {
      "id": "C",
      "text": "Escriba una clave de acceso a largo plazo directamente en el código fuente.",
      "explanation": "Debe evitarse debido a los riesgos de filtración y de gestión de la revocación de credenciales."
    }
  ],
  "correct": [
    "C"
  ],
  "id": "fund-iam-105",
  "objectiveId": "principal-role",
  "prompt": "Una aplicación en EC2 escribe resultados en un prefijo específico de un bucket de S3. Seleccione una forma incorrecta de conceder permisos.",
  "requiredChoices": 1,
  "revision": 4,
  "sectionId": "principal-role",
  "selectionPolarity": "incorrect",
  "source": {
    "label": "Roles de IAM para EC2",
    "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/iam-roles-for-amazon-ec2.html"
  },
  "title": "Principales y condiciones para asumir roles",
  "unitId": "fundamentals.identity-access",
  "version": "2026-11-rebuild"
}
```
