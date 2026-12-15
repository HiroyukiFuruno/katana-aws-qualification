## fund-testing-009
- locale: es
- revision: 4
- correct: A,B
- asset SHA: c396f2e45062db0980f9ec00c197a65f865ffc56021a032c7b2b4d37219ab593
- question SHA: 7656da912118e32f048436692c8fc422fe58d3f64819d15f1cc9f089c5141d0d
- source URLs: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display URL: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- display sources: https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html=>https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html
- AWS reachability: HTTP 200; redirect:error verified
- support: 10言語のprompt・全選択肢・解説・正答（finalはlearning含む）を個別照合。AWS公式URLはHTTP 200かつ転送なしを確認し、テストレベル、継続的統合、CodeBuild test reporting/parallel testの設問事実を支持する。
- meaning: 確認済み
- prompt: 確認済み
- choices: 確認済み
- explanation: 確認済み
- answer: 確認済み
- learning: 確認済み
- observed prompt/choices/explanations: 正答側・主要誤答側の条件と各explanationを個別確認。単体/結合/E2E、CI、report、quality gate、回帰の意味境界を保持。
- condition-change: 条件変更: quality gate条件を変えても成功件数だけでなく失敗/未実行を判定する。
- locale reading judgement: es は正本と同じ正答ID・選択条件を保持し、テスト粒度・失敗判定・レポートの意味反転なし。

### Current asset content read

```json
{
  "category": "テスト品質",
  "choices": [
    {
      "id": "A",
      "text": "Ejecutar las pruebas de integración obligatorias para el commit candidato que se pasará a producción y usar su éxito para decidir si se realiza el release.",
      "explanation": "Usar el resultado del mismo commit que el candidato de entrega permite confirmar que ese candidato superó la verificación obligatoria."
    },
    {
      "id": "B",
      "text": "Exportar los datos sin procesar de los resultados a Amazon S3, vincular el SHA del commit con el ID de build de CodeBuild y conservarlos hasta la auditoría 90 días después.",
      "explanation": "Conservar el resultado vinculado al build permite rastrear incluso después de 90 días el resultado de la verificación del cambio entregado."
    },
    {
      "id": "C",
      "text": "Pasar el candidato a producción si sus pruebas fallan, siempre que el commit inmediatamente anterior haya tenido éxito.",
      "explanation": "El resultado del commit anterior no permite verificar los requisitos del candidato."
    },
    {
      "id": "D",
      "text": "El día de la auditoría, consultar únicamente el informe de pruebas estándar de CodeBuild.",
      "explanation": "El informe estándar caduca 30 días después de su creación."
    },
    {
      "id": "E",
      "text": "Guardar los resultados de las pruebas, pero no asociarlos con ningún commit ni build.",
      "explanation": "No se puede rastrear a qué candidato corresponde el resultado de la verificación."
    }
  ],
  "correct": [
    "A",
    "B"
  ],
  "id": "fund-testing-009",
  "objectiveId": "quality-gates",
  "prompt": "Un responsable de releases valida en AWS CodeBuild un commit candidato para usarlo en el entorno de staging. Solo debe pasar a producción cuando las pruebas de integración obligatorias tengan éxito, y un auditor debe poder confirmar 90 días después qué commit superó la verificación. Elija dos medidas que cumplan ambos requisitos.",
  "requiredChoices": 2,
  "revision": 4,
  "sectionId": "quality-gates",
  "selectionPolarity": "correct",
  "source": {
    "label": "Informes de pruebas en AWS CodeBuild",
    "url": "https://docs.aws.amazon.com/codebuild/latest/userguide/test-reporting.html"
  },
  "title": "Evidencias para las decisiones de promoción",
  "unitId": "fundamentals.testing-quality",
  "version": "2026-11-learning"
}
```
