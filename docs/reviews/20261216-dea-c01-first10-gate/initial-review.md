# DEA-C01 mock-2026-11 first10 self audit

- reviewer: /root/recovery_audit
- repository: /Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215
- branch: release/scs-saa-aif-audit-20261216
- scope: current Japanese asset plus 9 translations; prompt, all choices/explanations, correct, learning read per ID/locale

## Independent semantic result and AWS primary-source check

The 10 locale records below were read as complete fields, not only checked for non-empty values. All ten IDs exist in all ten assets, revisions and correct-choice IDs agree, and each locale preserves the scenario boundary and the correct answer. The current asset SHA values are recorded above.

| ID | 判定 | AWS一次資料と確認点 | 条件適用/未確認 |
|---|---|---|---|
| `dea-c01-practice-01@2` | PASS | [Glue job bookmarks](https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html): Glue persists prior input-processing state and processes new data on scheduled reruns; S3 supported sources use last-modified state. | Cは直接事実に合う。書き込み側の重複排除は別設計というlearningも過剰主張なし。 |
| `dea-c01-practice-02@2` | PASS | [Athena partitioning](https://docs.aws.amazon.com/athena/latest/ug/partitions.html) and [columnar storage](https://docs.aws.amazon.com/athena/latest/ug/columnar-storage.html): partition predicates reduce scanned partitions and Parquet/columnar reads only required columns. | Aは日付partition+Parquetの組合せ。SQL継続は条件適用。 |
| `dea-c01-practice-03@2` | PASS | [Athena MERGE INTO](https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html): transactional update/delete/insert, supported only for Iceberg in engine version 3. | Cは直接支持。入力キー一意の前提も保持。 |
| `dea-c01-practice-04@2` | PASS | [Redshift COPY](https://docs.aws.amazon.com/redshift/latest/dg/r_COPY.html): loads S3 data into a persistent table; [load data best practices](https://docs.aws.amazon.com/redshift/latest/dg/c_loading-data-best-practices.html) covers parallel/equal-sized files. | Dは直接事実と条件適用。Spectrum external tableの非永続性も説明と一致。 |
| `dea-c01-practice-05@2` | PASS | [Lake Formation permissions reference](https://docs.aws.amazon.com/lake-formation/latest/dg/lf-permissions-reference.html): table with column filter has SELECT permission; [column-level permissions](https://docs.aws.amazon.com/lake-formation/latest/dg/column-level-permissions.html) documents column restriction. | Bは直接支持。S3原本への直接アクセスなしは設問前提で、LFが自動でそのIAM経路を消すという主張ではない。 |
| `dea-c01-practice-06@2` | PASS | [Kinesis retention](https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html): retention is configurable up to 365 days and must cover consumer recovery/read time. | Dは7日以上に設定する直接適用。TRIM_HORIZONだけでは期限切れを復元しない説明も妥当。 |
| `dea-c01-practice-07@1` | PASS | [Athena MERGE INTO](https://docs.aws.amazon.com/athena/latest/ug/merge-into-statement.html) supports transactional update/insert for Iceberg engine 3; [Iceberg MERGE INTO](https://iceberg.apache.org/docs/latest/spark-writes/#merge-into) documents conditional merge semantics. | source sequenceの最大値を残し既存より新しい時だけMERGEする部分は、問題文が明示する単調増加sequenceを使った適用推論。AWS/Icebergが特定のsequence列を自動管理すると主張していないため、直接事実との混同なし。 |
| `dea-c01-practice-08@1` | PASS | [Apache Flink Timely Stream Processing](https://nightlies.apache.org/flink/flink-docs-release-1.20/docs/concepts/time/) documents event time and watermarks; [Flink Checkpoints](https://nightlies.apache.org/flink/flink-docs-release-1.20/docs/ops/state/checkpoints/) documents consistent state snapshots for recovery. | Dのwatermark・遅延イベント処理・checkpointはFlink原典の直接事実と設問条件への適用で構成される。late-eventの別出力先は条件に合わせた設計選択であり、単独資料にないことだけでPARTIALにはしない。 |
| `dea-c01-practice-09@1` | PASS | [Redshift distribution style](https://docs.aws.amazon.com/redshift/latest/dg/c_best-practices-best-dist-key.html): collocate common join columns using corresponding DISTKEY and minimize redistribution. | Bは直接支持。均等分布・ALL複製不可の条件と整合。 |
| `dea-c01-practice-10@1` | PASS | [AWS Glue Data Quality](https://docs.aws.amazon.com/glue/latest/dg/glue-data-quality.html) explicitly describes identifying exact bad records, quarantining/fixing them, and filtering bad data before loading an ETL dataset. | 正常行の公開、元データとbatch IDの保持は設問が明示する運用要件への実装推論。Glueがbatch IDを自動保持すると主張していないため、直接事実との混同なし。 |

### Cross-locale semantic boundary

- `01`〜`06`, `09`, `10`は全localeでpromptの前提、A〜Dの役割、correct、learning.reason/conceptの意味境界が一致した。
- `07`は全localeで「順序のない重複イベント」「単調増加sequence」「古い再配送を巻き戻さない」「最大sequenceを条件にMERGE」の境界が一致した。MERGEの機能はAthena/Iceberg原典、sequence採用は明示条件からの適用推論であり、partial理由にはしない。
- `08`は全localeで「発生時刻」「5分窓」「2分通常遅延」「極端な遅延の別処理」「再起動後の状態復元」の境界が一致した。[Apache Flink Timely Stream Processing](https://nightlies.apache.org/flink/flink-docs-release-1.20/docs/concepts/time/) がevent time/watermark、[Flink Checkpoints](https://nightlies.apache.org/flink/flink-docs-release-1.20/docs/ops/state/checkpoints/) がstate recoveryを直接支持する。late-eventの別出力は設問条件への適用推論。
- `10`は全localeで「欠落customer ID」「正常行の予定公開」「不良行の原文+batch ID保持」の境界が一致した。Glue Data Qualityのbad-record identification/quarantine/filteringが直接事実で、元データ・batch IDの保持と正常行の公開は設問条件に基づく実装推論。

### Overall

Reviewed: 10, partial: 0. No translation meaning reversal or answer-ID drift was found. Scenario application alone was not treated as partial. This is scratch evidence only; no tracked file, ledger, or教材 was changed.

## Asset SHA-256
- ja: 4d60abb782aa23b4c68497c0f367d08283239a2e81b452fe0c32a55c93f63ae4
- en: fd2958fa34fffa8609b207f83b00cb8e7a9acdc7ccf5efded5975a3b9690c71a
- de: 34097223bd7b50a18b6c97d2aaf8407783b902868f757b5ab6277a7332812662
- es: a12ba6f4e38afb60d1c1f2873d63159b9e8b480317a65f92942b49e82a4bbe99
- fr: c46ff518be0202dffbdb40e2614eca5a9bf684cb9545d30d006e43aee15fc157
- it: 753ceb66447bcdbf47770c55be597ede61ac9518e259aecce147b0d4dff6e169
- ko: c457fd512429490e61f0ccd199914da30b728119ae14d0fb53e5e33610ae21db
- pt: 2ef54bd4f906e58a38589cf3854713bd77ffc0bef9aaba417a3bdf8271334cf6
- zh-CN: d3b55b452261ee902e82856a66810274eac3056bb2157f4024aaf5a2d4f2f410
- zh-TW: 7a1aea53317bd21d8aabd724e9fae5d40b9815fde1ef75afc1a88b17bff8f8a4

## dea-c01-practice-01@2 (correct C)

### ja
- title: 増分のS3処理
- prompt: S3に日々Parquetが追加される。Glue ETLを定期実行し、同じジョブの直前成功分と比べて新規・変更オブジェクトを処理したい。独自チェックポイントを管理せず、新旧ファイルは更新時刻で判別できる。
- choices: A=Glueクローラーをジョブ前に再実行するだけにする [スキーマ更新はできるがジョブごとの処理済み状態を持たない。] / B=Glue Data Catalogのデータベース名を変更する [メタデータの名前を変えても処理済み入力は追跡しない。] / C=Glueのジョブブックマークを有効にする [入力処理の状態を記録し、対応ソースで増分処理ができる。] / D=S3のバージョニングでETL入力を制御する [バージョン保持とジョブの処理位置は別の機能である。]
- correct: C
- learning.reason: 入力処理の状態を記録し、対応ソースで増分処理ができる。
- learning.concept: ジョブブックマークは入力側を追跡し、書き込み結果の重複排除は別途設計する。
### en
- title: Incremental S3 Processing
- prompt: Parquet files are added to S3 every day. You run a Glue ETL job on a schedule and want to process new and changed objects compared with the previous successful run of the same job. You do not want to manage custom checkpoints, and new and changed files can be identified by their modification times.
- choices: A=Only rerun the Glue crawler before the job [This can update the schema, but it does not maintain the processing state for each job run.] / B=Change the Glue Data Catalog database name [Changing the metadata name does not track which inputs have already been processed.] / C=Enable Glue job bookmarks [They record input-processing state and support incremental processing for supported sources.] / D=Control ETL inputs with S3 Versioning [Version retention and the job's processing position are separate functions.]
- correct: C
- learning.reason: They record input-processing state and support incremental processing for supported sources.
- learning.concept: Job bookmarks track the input side; deduplication of write results requires separate design.
### de
- title: Inkrementelle S3-Verarbeitung
- prompt: S3 werden täglich Parquet-Dateien hinzugefügt. Sie führen regelmäßig einen Glue-ETL-Job aus und möchten neue und geänderte Objekte im Vergleich zur letzten erfolgreichen Ausführung desselben Jobs verarbeiten. Sie möchten keine eigenen Prüfpunkte verwalten, und neue sowie geänderte Dateien können anhand ihrer Änderungszeit erkannt werden.
- choices: A=Nur den Glue-Crawler vor dem Job erneut ausführen [Dadurch kann das Schema aktualisiert werden, aber der Verarbeitungsstatus der einzelnen Jobausführungen wird nicht gespeichert.] / B=Den Namen der Glue Data Catalog-Datenbank ändern [Eine Änderung des Metadatennamens verfolgt nicht, welche Eingaben bereits verarbeitet wurden.] / C=Glue-Job-Lesezeichen aktivieren [Sie zeichnen den Status der Eingabeverarbeitung auf und ermöglichen für unterstützte Quellen eine inkrementelle Verarbeitung.] / D=ETL-Eingaben mit S3 Versioning steuern [Die Aufbewahrung von Versionen und die Verarbeitungsposition des Jobs sind unterschiedliche Funktionen.]
- correct: C
- learning.reason: Sie zeichnen den Status der Eingabeverarbeitung auf und ermöglichen für unterstützte Quellen eine inkrementelle Verarbeitung.
- learning.concept: Job-Lesezeichen verfolgen die Eingabeseite; die Deduplizierung der Schreibergebnisse muss separat entworfen werden.
### es
- title: Procesamiento incremental de S3
- prompt: Cada día se agregan archivos Parquet a S3. Ejecuta un trabajo de Glue ETL de forma programada y desea procesar los objetos nuevos y modificados en comparación con la ejecución correcta anterior del mismo trabajo. No quiere administrar puntos de control personalizados, y los archivos nuevos y modificados se pueden identificar mediante sus horas de modificación.
- choices: A=Volver a ejecutar únicamente el crawler de Glue antes del trabajo [Esto puede actualizar el esquema, pero no mantiene el estado de procesamiento de cada ejecución del trabajo.] / B=Cambiar el nombre de la base de datos de Glue Data Catalog [Cambiar el nombre de los metadatos no realiza un seguimiento de las entradas que ya se procesaron.] / C=Activar los marcadores de trabajo de Glue [Registran el estado del procesamiento de las entradas y permiten el procesamiento incremental para los orígenes compatibles.] / D=Controlar las entradas de ETL con S3 Versioning [La retención de versiones y la posición de procesamiento del trabajo son funciones diferentes.]
- correct: C
- learning.reason: Registran el estado del procesamiento de las entradas y permiten el procesamiento incremental para los orígenes compatibles.
- learning.concept: Los marcadores de trabajo realizan un seguimiento del lado de entrada; la eliminación de duplicados en los resultados escritos requiere un diseño independiente.
### fr
- title: Traitement incrémentiel de S3
- prompt: Des fichiers Parquet sont ajoutés chaque jour dans S3. Vous exécutez régulièrement une tâche Glue ETL et souhaitez traiter les objets nouveaux et modifiés par rapport à la dernière exécution réussie de cette même tâche. Vous ne voulez pas gérer de points de contrôle personnalisés, et les fichiers nouveaux et modifiés peuvent être identifiés grâce à leur heure de modification.
- choices: A=Relancer uniquement le crawler Glue avant la tâche [Cela peut mettre à jour le schéma, mais ne conserve pas l’état de traitement de chaque exécution.] / B=Modifier le nom de la base de données du Glue Data Catalog [Modifier le nom des métadonnées ne permet pas de suivre les entrées déjà traitées.] / C=Activer les signets de tâche Glue [Ils enregistrent l’état de traitement des entrées et permettent un traitement incrémentiel pour les sources prises en charge.] / D=Contrôler les entrées ETL avec S3 Versioning [La conservation des versions et la position de traitement de la tâche sont deux fonctions distinctes.]
- correct: C
- learning.reason: Ils enregistrent l’état de traitement des entrées et permettent un traitement incrémentiel pour les sources prises en charge.
- learning.concept: Les signets de tâche suivent le côté entrée ; la déduplication des résultats écrits doit être conçue séparément.
### it
- title: Elaborazione incrementale di S3
- prompt: Ogni giorno vengono aggiunti file Parquet a S3. Esegui un job Glue ETL secondo una pianificazione e vuoi elaborare gli oggetti nuovi e modificati rispetto all'esecuzione precedente riuscita dello stesso job. Non vuoi gestire checkpoint personalizzati e i file nuovi e modificati possono essere identificati in base all'ora di modifica.
- choices: A=Eseguire nuovamente solo il crawler Glue prima del job [Questo può aggiornare lo schema, ma non mantiene lo stato di elaborazione di ogni esecuzione del job.] / B=Cambiare il nome del database di Glue Data Catalog [Cambiare il nome dei metadati non tiene traccia degli input già elaborati.] / C=Abilitare i job bookmark di Glue [Registrano lo stato di elaborazione degli input e consentono l'elaborazione incrementale per le origini supportate.] / D=Controllare gli input ETL con S3 Versioning [La conservazione delle versioni e la posizione di elaborazione del job sono funzioni distinte.]
- correct: C
- learning.reason: Registrano lo stato di elaborazione degli input e consentono l'elaborazione incrementale per le origini supportate.
- learning.concept: I job bookmark tengono traccia del lato di input; la deduplicazione dei risultati scritti richiede una progettazione separata.
### ko
- title: 증분 S3 처리
- prompt: S3에 매일 Parquet 파일이 추가됩니다. Glue ETL을 정기적으로 실행하고, 동일한 작업의 직전 성공 실행 시점과 비교하여 새 객체와 변경된 객체를 처리하려고 합니다. 사용자 지정 체크포인트를 관리하지 않고, 수정 시간으로 새 파일과 변경된 파일을 식별할 수 있습니다.
- choices: A=작업 전에 Glue 크롤러를 다시 실행하기만 합니다. [스키마는 업데이트할 수 있지만 작업별 처리 상태를 유지하지는 않습니다.] / B=Glue Data Catalog 데이터베이스 이름을 변경합니다. [메타데이터 이름을 변경해도 이미 처리된 입력을 추적하지는 않습니다.] / C=Glue 작업 북마크를 활성화합니다. [입력 처리 상태를 기록하고 지원되는 소스에 대해 증분 처리를 수행할 수 있습니다.] / D=S3 Versioning으로 ETL 입력을 제어합니다. [버전 보존과 작업의 처리 위치는 별개의 기능입니다.]
- correct: C
- learning.reason: 입력 처리 상태를 기록하고 지원되는 소스에 대해 증분 처리를 수행할 수 있습니다.
- learning.concept: 작업 북마크는 입력 측을 추적하며, 쓰기 결과의 중복 제거는 별도로 설계해야 합니다.
### pt
- title: Processamento incremental do S3
- prompt: Arquivos Parquet são adicionados diariamente ao S3. Você executa um trabalho de Glue ETL em uma programação e quer processar os objetos novos e alterados em comparação com a execução bem-sucedida anterior do mesmo trabalho. Você não quer gerenciar pontos de verificação personalizados, e os arquivos novos e alterados podem ser identificados pelos horários de modificação.
- choices: A=Apenas executar novamente o crawler do Glue antes do trabalho [Isso pode atualizar o esquema, mas não mantém o estado de processamento de cada execução do trabalho.] / B=Alterar o nome do banco de dados do Glue Data Catalog [Alterar o nome dos metadados não rastreia quais entradas já foram processadas.] / C=Ativar os marcadores de trabalho do Glue [Eles registram o estado do processamento das entradas e permitem o processamento incremental para fontes compatíveis.] / D=Controlar as entradas do ETL com o S3 Versioning [A retenção de versões e a posição de processamento do trabalho são funções diferentes.]
- correct: C
- learning.reason: Eles registram o estado do processamento das entradas e permitem o processamento incremental para fontes compatíveis.
- learning.concept: Os marcadores de trabalho rastreiam o lado da entrada; a eliminação de duplicatas nos resultados gravados exige um projeto separado.
### zh-CN
- title: S3 增量处理
- prompt: S3 中每天都会添加 Parquet 文件。您定期运行 Glue ETL，并希望将本次处理范围与同一作业上一次成功运行时相比，处理新增和已更改的对象。您不希望管理自定义检查点，而且可以通过更新时间识别新文件和已更改文件。
- choices: A=只在作业运行前重新运行 Glue 爬网程序 [这可以更新架构，但不会维护每次作业运行的处理状态。] / B=更改 Glue Data Catalog 数据库名称 [更改元数据名称不会跟踪哪些输入已经处理过。] / C=启用 Glue 作业书签 [它会记录输入处理状态，并支持对受支持数据源进行增量处理。] / D=使用 S3 Versioning 控制 ETL 输入 [版本保留与作业的处理位置是不同的功能。]
- correct: C
- learning.reason: 它会记录输入处理状态，并支持对受支持数据源进行增量处理。
- learning.concept: 作业书签跟踪输入端；写入结果的去重需要单独设计。
### zh-TW
- title: S3 增量處理
- prompt: S3 中每天都會新增 Parquet 檔案。您定期執行 Glue ETL，並希望比較同一作業前一次成功執行的結果，處理新增及已變更的物件。您不希望管理自訂檢查點，而且可以透過更新時間辨識新檔案與已變更檔案。
- choices: A=只在作業前重新執行 Glue 爬蟲程式 [這可以更新結構描述，但不會維護每次作業執行的處理狀態。] / B=變更 Glue Data Catalog 資料庫名稱 [變更中繼資料名稱不會追蹤哪些輸入已經處理過。] / C=啟用 Glue 工作書籤 [它會記錄輸入處理狀態，並支援對支援的來源進行增量處理。] / D=使用 S3 Versioning 控制 ETL 輸入 [版本保留與作業的處理位置是不同功能。]
- correct: C
- learning.reason: 它會記錄輸入處理狀態，並支援對支援的來源進行增量處理。
- learning.concept: 工作書籤會追蹤輸入端；寫入結果的重複資料刪除需要另外設計。

## dea-c01-practice-02@2 (correct A)

### ja
- title: Athenaの読み取り量
- prompt: 監査ログが毎日S3に届く。Athenaの典型的クエリでは日付範囲を必ず指定し、広いスキーマのうち数列しか読まない。既存のSQLを使いつつスキャン量は日付と列の両方で削減したい。
- choices: A=日付パーティション付きのParquetを使う [パーティションプルーニングと列の絞り込みを利用できる。] / B=単一CSVをgzipで圧縮する [圧縮はできるが、日付パーティションと列単位の読み取りを得られない。] / C=日付パーティション付きのテキスト形式にする [日付は絞れるが必要列だけの読み取りには列指向形式が適する。] / D=S3バケットのバージョニングを有効にする [オブジェクトの履歴管理で、クエリの走査範囲は絞らない。]
- correct: A
- learning.reason: パーティションプルーニングと列の絞り込みを利用できる。
- learning.concept: WHERE句でパーティションキーを絞り、SELECTでは必要列だけ指定する。
### en
- title: Athena Data Scanned
- prompt: Audit logs arrive in S3 every day. Typical Athena queries always specify a date range and read only a few columns from a wide schema. You want to reduce the amount scanned by both date and column while continuing to use existing SQL.
- choices: A=Use Parquet with date partitioning [This enables partition pruning and column selection.] / B=Compress a single CSV file with gzip [Compression is possible, but this does not provide date partitioning or column-level reads.] / C=Use a date-partitioned text format [The date can be filtered, but a columnar format is appropriate for reading only the required columns.] / D=Enable versioning on the S3 bucket [Versioning manages object history but does not narrow the query scan range.]
- correct: A
- learning.reason: This enables partition pruning and column selection.
- learning.concept: Filter the partition key in the WHERE clause and specify only the required columns in SELECT.
### de
- title: Von Athena gelesene Datenmenge
- prompt: Prüfungsprotokolle treffen täglich in S3 ein. Typische Athena-Abfragen geben immer einen Datumsbereich an und lesen aus einem umfangreichen Schema nur wenige Spalten. Sie möchten weiterhin das vorhandene SQL verwenden und die gescannte Datenmenge sowohl nach Datum als auch nach Spalten reduzieren.
- choices: A=Parquet mit Datumspartitionierung verwenden [Damit können Partitionsbereinigung und Spaltenauswahl genutzt werden.] / B=Eine einzelne CSV-Datei mit gzip komprimieren [Eine Komprimierung ist möglich, bietet aber weder Datumspartitionierung noch das Lesen auf Spaltenebene.] / C=Ein nach Datum partitioniertes Textformat verwenden [Das Datum kann gefiltert werden, aber zum Lesen nur der benötigten Spalten eignet sich ein spaltenorientiertes Format.] / D=Die Versionierung für den S3-Bucket aktivieren [Die Versionierung verwaltet den Objektverlauf, schränkt aber den Scanbereich der Abfrage nicht ein.]
- correct: A
- learning.reason: Damit können Partitionsbereinigung und Spaltenauswahl genutzt werden.
- learning.concept: Filtern Sie den Partitionsschlüssel in der WHERE-Klausel und geben Sie in SELECT nur die benötigten Spalten an.
### es
- title: Cantidad leída por Athena
- prompt: Los registros de auditoría llegan a S3 todos los días. Las consultas típicas de Athena siempre especifican un intervalo de fechas y leen solo unas pocas columnas de un esquema amplio. Desea seguir usando el SQL existente y reducir la cantidad escaneada tanto por fecha como por columna.
- choices: A=Usar Parquet particionado por fecha [Esto permite usar el recorte de particiones y la selección de columnas.] / B=Comprimir un único CSV con gzip [La compresión es posible, pero no proporciona particionamiento por fecha ni lectura por columnas.] / C=Usar un formato de texto particionado por fecha [Se puede filtrar por fecha, pero para leer solo las columnas necesarias es adecuado un formato columnar.] / D=Habilitar el control de versiones del bucket de S3 [El control de versiones administra el historial de los objetos, pero no reduce el intervalo escaneado por la consulta.]
- correct: A
- learning.reason: Esto permite usar el recorte de particiones y la selección de columnas.
- learning.concept: Filtre la clave de partición en la cláusula WHERE y especifique solo las columnas necesarias en SELECT.
### fr
- title: Volume lu par Athena
- prompt: Les journaux d’audit arrivent chaque jour dans S3. Les requêtes Athena typiques spécifient toujours une plage de dates et ne lisent que quelques colonnes d’un schéma étendu. Vous souhaitez continuer à utiliser le SQL existant tout en réduisant le volume analysé en fonction de la date et des colonnes.
- choices: A=Utiliser Parquet partitionné par date [Cela permet l’élagage des partitions et la sélection des colonnes.] / B=Compresser un fichier CSV unique avec gzip [La compression est possible, mais elle ne fournit ni partitionnement par date ni lecture au niveau des colonnes.] / C=Utiliser un format texte partitionné par date [La date peut être filtrée, mais un format en colonnes convient pour ne lire que les colonnes nécessaires.] / D=Activer le versionnement du compartiment S3 [Le versionnement gère l’historique des objets, mais ne réduit pas la plage analysée par la requête.]
- correct: A
- learning.reason: Cela permet l’élagage des partitions et la sélection des colonnes.
- learning.concept: Filtrez la clé de partition dans la clause WHERE et spécifiez uniquement les colonnes nécessaires dans SELECT.
### it
- title: Quantità letta da Athena
- prompt: I log di audit arrivano in S3 ogni giorno. Le query tipiche di Athena specificano sempre un intervallo di date e leggono solo poche colonne di uno schema ampio. Vuoi continuare a usare il SQL esistente e ridurre la quantità analizzata sia in base alla data sia in base alle colonne.
- choices: A=Usare Parquet partizionato per data [Consente di usare il pruning delle partizioni e la selezione delle colonne.] / B=Comprimere un singolo CSV con gzip [La compressione è possibile, ma non offre il partizionamento per data né la lettura a livello di colonna.] / C=Usare un formato testuale partizionato per data [È possibile filtrare la data, ma per leggere solo le colonne necessarie è adatto un formato colonnare.] / D=Abilitare il versioning del bucket S3 [Il versioning gestisce la cronologia degli oggetti, ma non restringe l’intervallo analizzato dalla query.]
- correct: A
- learning.reason: Consente di usare il pruning delle partizioni e la selezione delle colonne.
- learning.concept: Filtra la chiave di partizione nella clausola WHERE e specifica solo le colonne necessarie in SELECT.
### ko
- title: Athena의 읽기 데이터 양
- prompt: 감사 로그가 매일 S3에 도착한다. Athena의 일반적인 쿼리는 항상 날짜 범위를 지정하고, 넓은 스키마에서 몇 개의 열만 읽는다. 기존 SQL을 계속 사용하면서 날짜와 열 모두를 기준으로 스캔되는 데이터 양을 줄이려고 한다.
- choices: A=날짜로 파티션된 Parquet 사용 [파티션 프루닝과 열 선택을 사용할 수 있다.] / B=단일 CSV를 gzip으로 압축 [압축은 가능하지만 날짜 파티션과 열 단위 읽기는 제공하지 않는다.] / C=날짜로 파티션된 텍스트 형식 사용 [날짜로 필터링할 수는 있지만 필요한 열만 읽으려면 열 지향 형식이 적합하다.] / D=S3 버킷 버전 관리 활성화 [객체 이력을 관리하는 기능이며 쿼리의 스캔 범위를 줄이지 않는다.]
- correct: A
- learning.reason: 파티션 프루닝과 열 선택을 사용할 수 있다.
- learning.concept: WHERE 절에서 파티션 키를 필터링하고 SELECT에서는 필요한 열만 지정한다.
### pt
- title: Volume de leitura do Athena
- prompt: Os logs de auditoria chegam ao S3 todos os dias. As consultas típicas do Athena sempre especificam um intervalo de datas e leem apenas algumas colunas de um esquema amplo. Você deseja continuar usando o SQL existente e reduzir a quantidade verificada tanto por data quanto por coluna.
- choices: A=Usar Parquet particionado por data [Isso permite usar a eliminação de partições e a seleção de colunas.] / B=Comprimir um único CSV com gzip [A compressão é possível, mas não oferece particionamento por data nem leitura por coluna.] / C=Usar um formato de texto particionado por data [É possível filtrar por data, mas um formato colunar é adequado para ler apenas as colunas necessárias.] / D=Ativar o versionamento do bucket do S3 [O versionamento gerencia o histórico dos objetos, mas não reduz o intervalo verificado pela consulta.]
- correct: A
- learning.reason: Isso permite usar a eliminação de partições e a seleção de colunas.
- learning.concept: Filtre a chave de partição na cláusula WHERE e especifique somente as colunas necessárias em SELECT.
### zh-CN
- title: Athena 的读取量
- prompt: 审核日志每天都会到达 S3。Athena 的典型查询始终指定日期范围，并且只读取宽表架构中的少数几列。希望继续使用现有 SQL，同时按日期和列两个维度减少扫描量。
- choices: A=使用按日期分区的 Parquet [这样可以利用分区裁剪和列筛选。] / B=将单个 CSV 文件压缩为 gzip [虽然可以压缩，但无法获得按日期分区和按列读取的能力。] / C=使用按日期分区的文本格式 [可以按日期筛选，但若只读取所需列，应使用列式格式。] / D=启用 S3 存储桶版本控制 [版本控制用于管理对象历史记录，不会缩小查询扫描范围。]
- correct: A
- learning.reason: 这样可以利用分区裁剪和列筛选。
- learning.concept: 在 WHERE 子句中筛选分区键，并在 SELECT 中只指定所需列。
### zh-TW
- title: Athena 的讀取量
- prompt: 稽核日誌每天都會送達 S3。Athena 的典型查詢一律指定日期範圍，而且只讀取寬廣結構描述中的少數欄。希望繼續使用現有 SQL，同時依日期和欄位兩個維度降低掃描量。
- choices: A=使用依日期分割的 Parquet [可以使用分割區裁剪和欄位篩選。] / B=將單一 CSV 壓縮為 gzip [雖然可以壓縮，但無法提供依日期分割和依欄位讀取。] / C=使用依日期分割的文字格式 [可以依日期篩選，但若只讀取必要欄位，應使用欄式格式。] / D=啟用 S3 儲存貯體版本控制 [版本控制管理物件歷程記錄，不會縮小查詢掃描範圍。]
- correct: A
- learning.reason: 可以使用分割區裁剪和欄位篩選。
- learning.concept: 在 WHERE 子句中篩選分割區索引鍵，並在 SELECT 中只指定必要欄位。

## dea-c01-practice-03@2 (correct C)

### ja
- title: 更新の取り込み
- prompt: Athenaエンジン3を使う。更新前後の値が入った日次ファイルから、Icebergテーブルの同一キーの値を更新し、新しいキーの行は追加する。各キーは入力で一意で、単一SQL文で適用したい。
- choices: A=INSERT INTOで全行を追加する [既存行の更新はせず、複数行が残り得る。] / B=Glueクローラーだけを起動する [カタログのメタデータを発見する処理で、既存行を変更しない。] / C=Athenaエンジンバージョン3のMERGE INTO [対応するIcebergテーブルで照合と更新・挿入を表現できる。] / D=CTASでステージングテーブルを作るだけにする [元テーブルの同一キーの更新や追加は適用しない。]
- correct: C
- learning.reason: 対応するIcebergテーブルで照合と更新・挿入を表現できる。
- learning.concept: 更新と挿入の条件、ソース側のキー重複を確認してからMERGEを実行する。
### en
- title: Capturing Updates
- prompt: You use Athena engine version 3. From a daily file containing values before and after an update, you need to update the value for an existing key in an Iceberg table and insert rows for new keys. Each key is unique in the input, and you want to apply the changes with a single SQL statement.
- choices: A=Use INSERT INTO to add all rows [Existing rows are not updated, so multiple rows for the same key may remain.] / B=Start only a Glue crawler [A crawler discovers catalog metadata; it does not modify existing rows.] / C=Use MERGE INTO with Athena engine version 3 [For a supported Iceberg table, it can express matching, updates, and inserts.] / D=Only create a staging table with CTAS [This does not apply updates or inserts for matching keys in the original table.]
- correct: C
- learning.reason: For a supported Iceberg table, it can express matching, updates, and inserts.
- learning.concept: Verify the update and insert conditions and confirm that keys are not duplicated on the source side before running MERGE.
### de
- title: Updates übernehmen
- prompt: Sie verwenden Athena-Engine-Version 3. Aus einer täglichen Datei mit den Werten vor und nach einer Aktualisierung müssen Sie den Wert eines vorhandenen Schlüssels in einer Iceberg-Tabelle aktualisieren und Zeilen für neue Schlüssel einfügen. Jeder Schlüssel ist in der Eingabe eindeutig, und Sie möchten die Änderungen mit einer einzigen SQL-Anweisung anwenden.
- choices: A=INSERT INTO verwenden, um alle Zeilen hinzuzufügen [Vorhandene Zeilen werden nicht aktualisiert, sodass mehrere Zeilen für denselben Schlüssel bestehen bleiben können.] / B=Nur einen Glue-Crawler starten [Ein Crawler ermittelt Katalogmetadaten, ändert aber keine vorhandenen Zeilen.] / C=MERGE INTO mit Athena-Engine-Version 3 verwenden [Für eine unterstützte Iceberg-Tabelle können damit Abgleich, Aktualisierungen und Einfügungen ausgedrückt werden.] / D=Nur mit CTAS eine Staging-Tabelle erstellen [Dadurch werden Aktualisierungen oder Einfügungen für übereinstimmende Schlüssel nicht auf die ursprüngliche Tabelle angewendet.]
- correct: C
- learning.reason: Für eine unterstützte Iceberg-Tabelle können damit Abgleich, Aktualisierungen und Einfügungen ausgedrückt werden.
- learning.concept: Prüfen Sie vor der Ausführung von MERGE die Bedingungen für Aktualisierungen und Einfügungen und bestätigen Sie, dass auf der Quellseite keine doppelten Schlüssel vorhanden sind.
### es
- title: Captura de actualizaciones
- prompt: Usa la versión 3 del motor de Athena. A partir de un archivo diario que contiene los valores anteriores y posteriores a una actualización, necesita actualizar el valor de una misma clave en una tabla Iceberg e insertar las filas correspondientes a claves nuevas. Cada clave es única en la entrada y desea aplicar los cambios con una sola instrucción SQL.
- choices: A=Usar INSERT INTO para agregar todas las filas [No se actualizan las filas existentes, por lo que pueden quedar varias filas para la misma clave.] / B=Iniciar únicamente un crawler de Glue [El crawler descubre metadatos del catálogo, pero no modifica las filas existentes.] / C=Usar MERGE INTO con la versión 3 del motor de Athena [En una tabla Iceberg compatible, permite expresar la coincidencia, las actualizaciones y las inserciones.] / D=Crear únicamente una tabla de staging con CTAS [Esto no aplica las actualizaciones ni las inserciones de claves coincidentes en la tabla original.]
- correct: C
- learning.reason: En una tabla Iceberg compatible, permite expresar la coincidencia, las actualizaciones y las inserciones.
- learning.concept: Verifique las condiciones de actualización e inserción y confirme que no haya claves duplicadas en el origen antes de ejecutar MERGE.
### fr
- title: Prise en compte des mises à jour
- prompt: Vous utilisez la version 3 du moteur Athena. À partir d’un fichier quotidien contenant les valeurs avant et après la mise à jour, vous devez mettre à jour la valeur d’une même clé dans une table Iceberg et insérer les lignes correspondant aux nouvelles clés. Chaque clé est unique dans l’entrée et vous souhaitez appliquer les changements avec une seule instruction SQL.
- choices: A=Utiliser INSERT INTO pour ajouter toutes les lignes [Les lignes existantes ne sont pas mises à jour et plusieurs lignes peuvent rester pour une même clé.] / B=Démarrer uniquement un crawler Glue [Le crawler découvre les métadonnées du catalogue, mais ne modifie pas les lignes existantes.] / C=Utiliser MERGE INTO avec la version 3 du moteur Athena [Pour une table Iceberg prise en charge, cette opération permet d’exprimer la correspondance, les mises à jour et les insertions.] / D=Créer uniquement une table intermédiaire avec CTAS [Cela n’applique pas les mises à jour ni les insertions des clés correspondantes dans la table d’origine.]
- correct: C
- learning.reason: Pour une table Iceberg prise en charge, cette opération permet d’exprimer la correspondance, les mises à jour et les insertions.
- learning.concept: Vérifiez les conditions de mise à jour et d’insertion et confirmez l’absence de clés dupliquées côté source avant d’exécuter MERGE.
### it
- title: Acquisizione degli aggiornamenti
- prompt: Usi la versione 3 del motore Athena. A partire da un file giornaliero che contiene i valori prima e dopo un aggiornamento, devi aggiornare il valore di una chiave esistente in una tabella Iceberg e inserire le righe relative alle nuove chiavi. Ogni chiave è univoca nell’input e vuoi applicare le modifiche con una singola istruzione SQL.
- choices: A=Usare INSERT INTO per aggiungere tutte le righe [Le righe esistenti non vengono aggiornate, quindi possono rimanere più righe per la stessa chiave.] / B=Avviare solo un crawler Glue [Il crawler individua i metadati del catalogo, ma non modifica le righe esistenti.] / C=Usare MERGE INTO con la versione 3 del motore Athena [Per una tabella Iceberg supportata, consente di esprimere la corrispondenza, gli aggiornamenti e gli inserimenti.] / D=Creare solo una tabella di staging con CTAS [Non applica gli aggiornamenti o gli inserimenti delle chiavi corrispondenti nella tabella originale.]
- correct: C
- learning.reason: Per una tabella Iceberg supportata, consente di esprimere la corrispondenza, gli aggiornamenti e gli inserimenti.
- learning.concept: Prima di eseguire MERGE, verifica le condizioni di aggiornamento e inserimento e conferma che non vi siano chiavi duplicate sul lato origine.
### ko
- title: 업데이트 수집
- prompt: Athena 엔진 버전 3을 사용한다. 업데이트 전후의 값이 포함된 일일 파일에서 Iceberg 테이블의 동일 키 값을 업데이트하고 새 키의 행을 삽입해야 한다. 입력에서 각 키는 고유하며, 단일 SQL 문으로 적용하려고 한다.
- choices: A=INSERT INTO로 모든 행 추가 [기존 행은 업데이트하지 않으므로 동일 키의 여러 행이 남을 수 있다.] / B=Glue 크롤러만 실행 [카탈로그 메타데이터를 검색하는 처리이며 기존 행을 변경하지 않는다.] / C=Athena 엔진 버전 3의 MERGE INTO 사용 [지원되는 Iceberg 테이블에서 일치, 업데이트 및 삽입을 표현할 수 있다.] / D=CTAS로 스테이징 테이블만 생성 [원본 테이블의 동일 키에 대한 업데이트나 추가를 적용하지 않는다.]
- correct: C
- learning.reason: 지원되는 Iceberg 테이블에서 일치, 업데이트 및 삽입을 표현할 수 있다.
- learning.concept: MERGE를 실행하기 전에 업데이트 및 삽입 조건과 소스 측 키 중복 여부를 확인한다.
### pt
- title: Captura de atualizações
- prompt: Você usa a versão 3 do mecanismo do Athena. A partir de um arquivo diário que contém os valores antes e depois da atualização, é necessário atualizar o valor da mesma chave em uma tabela Iceberg e inserir as linhas de novas chaves. Cada chave é exclusiva na entrada, e você deseja aplicar as alterações com uma única instrução SQL.
- choices: A=Usar INSERT INTO para adicionar todas as linhas [As linhas existentes não serão atualizadas, e várias linhas para a mesma chave podem permanecer.] / B=Iniciar somente um crawler do Glue [O crawler descobre metadados do catálogo, mas não modifica as linhas existentes.] / C=Usar MERGE INTO com a versão 3 do mecanismo do Athena [Em uma tabela Iceberg compatível, é possível expressar a correspondência, as atualizações e as inserções.] / D=Criar apenas uma tabela de preparação com CTAS [Isso não aplica atualizações nem inserções para chaves correspondentes na tabela original.]
- correct: C
- learning.reason: Em uma tabela Iceberg compatível, é possível expressar a correspondência, as atualizações e as inserções.
- learning.concept: Verifique as condições de atualização e inserção e confirme que não há chaves duplicadas na origem antes de executar MERGE.
### zh-CN
- title: 捕获更新
- prompt: 使用 Athena 引擎版本 3。需要从包含更新前后值的每日文件中，更新 Iceberg 表中相同键的值，并插入新键对应的行。输入中的每个键都是唯一的，并且希望通过单个 SQL 语句应用这些更改。
- choices: A=使用 INSERT INTO 添加所有行 [不会更新现有行，因此同一键可能会保留多行。] / B=仅启动 Glue 爬网程序 [爬网程序用于发现目录元数据，不会修改现有行。] / C=使用 Athena 引擎版本 3 的 MERGE INTO [对于受支持的 Iceberg 表，可以表达匹配、更新和插入操作。] / D=仅使用 CTAS 创建临时表 [不会将原表中相同键的更新或新增应用到原表。]
- correct: C
- learning.reason: 对于受支持的 Iceberg 表，可以表达匹配、更新和插入操作。
- learning.concept: 在执行 MERGE 前，确认更新和插入条件，并确认源端不存在重复键。
### zh-TW
- title: 擷取更新
- prompt: 使用 Athena 引擎版本 3。需要從包含更新前後值的每日檔案中，更新 Iceberg 資料表中相同索引鍵的值，並插入新索引鍵的資料列。輸入中的每個索引鍵都是唯一的，且希望使用單一 SQL 陳述式套用這些變更。
- choices: A=使用 INSERT INTO 新增所有資料列 [不會更新現有資料列，因此相同索引鍵可能會保留多筆資料列。] / B=只啟動 Glue 爬蟲程式 [爬蟲程式會探索目錄中繼資料，但不會修改現有資料列。] / C=使用 Athena 引擎版本 3 的 MERGE INTO [對於受支援的 Iceberg 資料表，可以表達比對、更新和插入。] / D=只使用 CTAS 建立暫存資料表 [不會將原始資料表中相同索引鍵的更新或新增套用到原始資料表。]
- correct: C
- learning.reason: 對於受支援的 Iceberg 資料表，可以表達比對、更新和插入。
- learning.concept: 執行 MERGE 前，確認更新和插入條件，並確認來源端沒有重複索引鍵。

## dea-c01-practice-04@2 (correct D)

### ja
- title: S3からRedshiftへの一括取り込み
- prompt: 毎晩S3へ均等なサイズの多数のファイルを出力する。Redshiftへ並列に読み込ませ、データをウェアハウス内に永続化したい。クライアントから個別INSERTはしない。
- choices: A=AthenaでSELECTを実行するだけ [検索結果の参照でありRedshiftへのロードを行わない。] / B=Redshift Spectrumの外部テーブルだけを作成する [S3上を参照できるがウェアハウスの内部表には永続化しない。] / C=クライアントから各行を個別INSERTする [ロード処理の並列性や効率を活かしにくい。] / D=S3を入力元にRedshiftのCOPYを使う [Redshiftの並列ロード機能を利用できる。]
- correct: D
- learning.reason: Redshiftの並列ロード機能を利用できる。
- learning.concept: COPYのIAMロールに入力データへの読み取り権限を与え、ファイル形式やエラー記録を確認する。
### en
- title: Bulk Loading from S3 to Redshift
- prompt: Every night, you output many files of uniform size to S3. You need to load them into Redshift in parallel and persist the data in the warehouse. You will not issue individual INSERT statements from a client.
- choices: A=Only run a SELECT in Athena [This reads query results but does not load data into Redshift.] / B=Create only an external table with Redshift Spectrum [This lets you query data in S3 but does not persist it in an internal warehouse table.] / C=Issue an individual INSERT for each row from a client [This makes it difficult to take advantage of parallel and efficient loading.] / D=Use Redshift COPY with S3 as the source [This uses Redshift's parallel loading capability.]
- correct: D
- learning.reason: This uses Redshift's parallel loading capability.
- learning.concept: Grant the COPY IAM role read access to the input data, and verify the file format and error logging.
### de
- title: Massenladen von S3 nach Redshift
- prompt: Jede Nacht geben Sie viele Dateien gleicher Größe in S3 aus. Sie müssen sie parallel in Redshift laden und die Daten im Data Warehouse dauerhaft speichern. Einzelne INSERT-Anweisungen vom Client aus werden nicht verwendet.
- choices: A=Nur eine SELECT-Abfrage in Athena ausführen [Damit werden Abfrageergebnisse gelesen, aber keine Daten in Redshift geladen.] / B=Nur eine externe Tabelle mit Redshift Spectrum erstellen [Damit können Daten in S3 abgefragt werden, sie werden aber nicht in einer internen Tabelle des Data Warehouse gespeichert.] / C=Vom Client aus für jede Zeile ein einzelnes INSERT ausführen [Dadurch lassen sich paralleles und effizientes Laden nur schwer nutzen.] / D=Redshift COPY mit S3 als Quelle verwenden [Damit wird die parallele Ladefunktion von Redshift genutzt.]
- correct: D
- learning.reason: Damit wird die parallele Ladefunktion von Redshift genutzt.
- learning.concept: Gewähren Sie der für COPY verwendeten IAM-Rolle Lesezugriff auf die Eingabedaten und prüfen Sie Dateiformat und Fehlerprotokollierung.
### es
- title: Carga masiva de S3 a Redshift
- prompt: Cada noche, genera en S3 muchos archivos de tamaño uniforme. Necesita cargarlos en paralelo en Redshift y conservar los datos en el almacén de datos. No ejecutará instrucciones INSERT individuales desde un cliente.
- choices: A=Ejecutar solo un SELECT en Athena [Esto consulta los resultados, pero no carga datos en Redshift.] / B=Crear únicamente una tabla externa de Redshift Spectrum [Esto permite consultar datos en S3, pero no los conserva en una tabla interna del almacén de datos.] / C=Ejecutar un INSERT individual para cada fila desde un cliente [Es difícil aprovechar la carga paralela y eficiente.] / D=Usar COPY de Redshift con S3 como origen [Esto utiliza la capacidad de carga paralela de Redshift.]
- correct: D
- learning.reason: Esto utiliza la capacidad de carga paralela de Redshift.
- learning.concept: Conceda al rol de IAM de COPY permisos de lectura sobre los datos de entrada y verifique el formato de los archivos y el registro de errores.
### fr
- title: Chargement en masse de S3 vers Redshift
- prompt: Chaque nuit, vous produisez dans S3 de nombreux fichiers de taille uniforme. Vous devez les charger en parallèle dans Redshift et conserver les données dans l’entrepôt de données. Vous n’exécuterez pas d’instructions INSERT individuelles depuis un client.
- choices: A=Exécuter uniquement un SELECT dans Athena [Cela consulte les résultats d’une requête, mais ne charge pas de données dans Redshift.] / B=Créer uniquement une table externe Redshift Spectrum [Cela permet de consulter les données dans S3, mais ne les conserve pas dans une table interne de l’entrepôt.] / C=Exécuter un INSERT individuel pour chaque ligne depuis un client [Cette méthode exploite difficilement le chargement parallèle et efficace.] / D=Utiliser COPY de Redshift avec S3 comme source [Cela utilise la fonctionnalité de chargement parallèle de Redshift.]
- correct: D
- learning.reason: Cela utilise la fonctionnalité de chargement parallèle de Redshift.
- learning.concept: Accordez au rôle IAM utilisé par COPY l’autorisation de lecture sur les données d’entrée, puis vérifiez le format des fichiers et la journalisation des erreurs.
### it
- title: Caricamento in blocco da S3 a Redshift
- prompt: Ogni notte produci in S3 numerosi file di dimensioni uniformi. Devi caricarli in parallelo in Redshift e rendere i dati persistenti nel data warehouse. Non eseguirai INSERT singoli da un client.
- choices: A=Eseguire solo una SELECT in Athena [Questo consulta i risultati della query, ma non carica dati in Redshift.] / B=Creare solo una tabella esterna con Redshift Spectrum [Consente di interrogare i dati in S3, ma non li rende persistenti in una tabella interna del data warehouse.] / C=Eseguire un INSERT singolo per ogni riga da un client [Rende difficile sfruttare il caricamento parallelo ed efficiente.] / D=Usare COPY di Redshift con S3 come origine [Utilizza la capacità di caricamento parallelo di Redshift.]
- correct: D
- learning.reason: Utilizza la capacità di caricamento parallelo di Redshift.
- learning.concept: Concedi al ruolo IAM usato da COPY l’autorizzazione di lettura sui dati di input e verifica il formato dei file e la registrazione degli errori.
### ko
- title: S3에서 Redshift로 일괄 로드
- prompt: 매일 밤 크기가 동일한 여러 파일을 S3로 출력한다. 파일을 Redshift에 병렬로 로드하고 데이터를 데이터 웨어하우스에 영속화해야 한다. 클라이언트에서 개별 INSERT를 실행하지 않는다.
- choices: A=Athena에서 SELECT만 실행 [쿼리 결과를 조회할 뿐 Redshift로 로드하지 않는다.] / B=Redshift Spectrum 외부 테이블만 생성 [S3의 데이터를 참조할 수 있지만 데이터 웨어하우스의 내부 테이블에 영속화하지 않는다.] / C=클라이언트에서 각 행을 개별 INSERT [병렬성과 효율적인 로드 기능을 활용하기 어렵다.] / D=S3를 입력 원본으로 Redshift COPY 사용 [Redshift의 병렬 로드 기능을 사용할 수 있다.]
- correct: D
- learning.reason: Redshift의 병렬 로드 기능을 사용할 수 있다.
- learning.concept: COPY의 IAM 역할에 입력 데이터 읽기 권한을 부여하고 파일 형식과 오류 기록을 확인한다.
### pt
- title: Carregamento em massa do S3 para o Redshift
- prompt: Todas as noites, muitos arquivos de tamanho uniforme são enviados para o S3. É necessário carregá-los em paralelo no Redshift e persistir os dados no data warehouse. Não serão executadas instruções INSERT individuais pelo cliente.
- choices: A=Executar apenas um SELECT no Athena [Isso consulta os resultados, mas não carrega dados no Redshift.] / B=Criar apenas uma tabela externa do Redshift Spectrum [Isso permite consultar dados no S3, mas não os persiste em uma tabela interna do data warehouse.] / C=Executar um INSERT individual para cada linha pelo cliente [É difícil aproveitar a capacidade de carregamento paralelo e eficiente.] / D=Usar COPY do Redshift com o S3 como origem [Isso utiliza o recurso de carregamento paralelo do Redshift.]
- correct: D
- learning.reason: Isso utiliza o recurso de carregamento paralelo do Redshift.
- learning.concept: Conceda à função do IAM usada pelo COPY acesso de leitura aos dados de entrada e verifique o formato dos arquivos e o registro de erros.
### zh-CN
- title: 从 S3 批量加载到 Redshift
- prompt: 每天晚上都会将大量大小相同的文件输出到 S3。需要将这些文件并行加载到 Redshift，并将数据持久化在数据仓库中。不通过客户端逐行执行 INSERT。
- choices: A=仅在 Athena 中执行 SELECT [这只是读取查询结果，不会将数据加载到 Redshift。] / B=仅创建 Redshift Spectrum 外部表 [这可以查询 S3 中的数据，但不会将其持久化到数据仓库内部表中。] / C=通过客户端逐行执行 INSERT [这种方式难以利用并行且高效的加载能力。] / D=以 S3 为输入源使用 Redshift COPY [这样可以利用 Redshift 的并行加载功能。]
- correct: D
- learning.reason: 这样可以利用 Redshift 的并行加载功能。
- learning.concept: 为 COPY 使用的 IAM 角色授予读取输入数据的权限，并确认文件格式和错误记录设置。
### zh-TW
- title: 從 S3 批次載入至 Redshift
- prompt: 每天晚上都會將許多大小相同的檔案輸出到 S3。需要將這些檔案平行載入 Redshift，並將資料持久化在資料倉儲中。不透過用戶端逐列執行 INSERT。
- choices: A=只在 Athena 中執行 SELECT [這只是讀取查詢結果，不會將資料載入 Redshift。] / B=只建立 Redshift Spectrum 外部資料表 [可以參照 S3 上的資料，但不會將資料持久化至資料倉儲的內部資料表。] / C=透過用戶端逐列執行 INSERT [難以利用平行且有效率的載入能力。] / D=以 S3 為輸入來源使用 Redshift COPY [可以使用 Redshift 的平行載入功能。]
- correct: D
- learning.reason: 可以使用 Redshift 的平行載入功能。
- learning.concept: 授予 COPY 的 IAM 角色讀取輸入資料的權限，並確認檔案格式和錯誤記錄設定。

## dea-c01-practice-05@2 (correct B)

### ja
- title: テーブル単位の権限
- prompt: Athenaを使う分析者へ同じS3データレイクの一部のカタログテーブルと列だけを公開する。利用者にS3原本への直アクセスは付与しない。列定義はコピーせず一元管理したい。
- choices: A=列ごとにIAMロールのs3:GetObject条件を設定する [一つのオブジェクト内のフィールドはS3権限で区別できない。] / B=Lake Formationのデータ権限 [対応エンジンと連携してテーブルや列単位の権限管理ができる。] / C=KMSキーのローテーションを有効にする [鍵の世代管理と列単位のアクセス管理は別である。] / D=S3バケットポリシーだけを使う [ファイルのアクセスは扱えるが、カタログの列単位では判定しない。]
- correct: B
- learning.reason: 対応エンジンと連携してテーブルや列単位の権限管理ができる。
- learning.concept: データレイクの論理権限に加え、利用者の直接S3アクセスが意図せず残っていないか確認する。
### en
- title: Table-Level Permissions
- prompt: You need to expose only some catalog tables and columns from the same S3 data lake to analysts using Athena. You will not grant users direct access to the original S3 data. You want to manage column definitions centrally rather than copying them.
- choices: A=Set an IAM role condition with s3:GetObject for each column [S3 permissions cannot distinguish fields within a single object.] / B=Use Lake Formation data permissions [In conjunction with supported engines, these permissions can manage access at the table and column levels.] / C=Enable KMS key rotation [Key generation management and column-level access management are separate concerns.] / D=Use only an S3 bucket policy [This handles file access but does not make catalog-level, column-based decisions.]
- correct: B
- learning.reason: In conjunction with supported engines, these permissions can manage access at the table and column levels.
- learning.concept: In addition to logical data-lake permissions, verify that users do not unintentionally retain direct S3 access.
### de
- title: Berechtigungen auf Tabellenebene
- prompt: Sie müssen Analysten, die Athena verwenden, nur einige Katalogtabellen und Spalten aus demselben S3-Datenlake bereitstellen. Den Benutzern wird kein direkter Zugriff auf die Quelldaten in S3 gewährt. Die Spaltendefinitionen sollen zentral verwaltet und nicht kopiert werden.
- choices: A=Für jede Spalte eine s3:GetObject-Bedingung in der IAM-Rolle festlegen [S3-Berechtigungen können Felder innerhalb eines einzelnen Objekts nicht unterscheiden.] / B=Lake-Formation-Datenberechtigungen verwenden [In Verbindung mit unterstützten Engines können damit Berechtigungen auf Tabellen- und Spaltenebene verwaltet werden.] / C=Die KMS-Schlüsselrotation aktivieren [Die Verwaltung von Schlüsselgenerationen und die Zugriffsverwaltung auf Spaltenebene sind unterschiedliche Themen.] / D=Nur eine S3-Bucket-Richtlinie verwenden [Sie steuert den Dateizugriff, führt aber keine Entscheidungen auf Katalogspaltenebene durch.]
- correct: B
- learning.reason: In Verbindung mit unterstützten Engines können damit Berechtigungen auf Tabellen- und Spaltenebene verwaltet werden.
- learning.concept: Prüfen Sie zusätzlich zu den logischen Berechtigungen des Datenlakes, dass Benutzer nicht unbeabsichtigt direkten S3-Zugriff behalten.
### es
- title: Permisos a nivel de tabla
- prompt: Debe exponer a los analistas que usan Athena solo algunas tablas del catálogo y columnas del mismo lago de datos de S3. No concederá a los usuarios acceso directo a los datos originales de S3. Desea administrar de forma centralizada las definiciones de las columnas sin copiarlas.
- choices: A=Establecer una condición s3:GetObject del rol de IAM para cada columna [Los permisos de S3 no pueden distinguir los campos dentro de un único objeto.] / B=Usar permisos de datos de Lake Formation [Junto con los motores compatibles, permiten administrar permisos a nivel de tabla y de columna.] / C=Habilitar la rotación de claves de KMS [La administración de generaciones de claves y la administración del acceso a nivel de columna son cuestiones distintas.] / D=Usar únicamente una política de bucket de S3 [Controla el acceso a los archivos, pero no toma decisiones a nivel de columna del catálogo.]
- correct: B
- learning.reason: Junto con los motores compatibles, permiten administrar permisos a nivel de tabla y de columna.
- learning.concept: Además de los permisos lógicos del lago de datos, confirme que los usuarios no conserven accidentalmente acceso directo a S3.
### fr
- title: Autorisations au niveau des tables
- prompt: Vous devez exposer aux analystes utilisant Athena uniquement certaines tables du catalogue et certaines colonnes du même lac de données S3. Vous ne leur accorderez pas d’accès direct aux données d’origine dans S3. Vous souhaitez gérer les définitions de colonnes de manière centralisée sans les copier.
- choices: A=Définir une condition s3:GetObject dans le rôle IAM pour chaque colonne [Les autorisations S3 ne peuvent pas distinguer les champs d’un même objet.] / B=Utiliser les autorisations de données de Lake Formation [Avec les moteurs pris en charge, elles permettent de gérer les autorisations au niveau des tables et des colonnes.] / C=Activer la rotation des clés KMS [La gestion des générations de clés et la gestion des accès au niveau des colonnes sont deux sujets distincts.] / D=Utiliser uniquement une stratégie de compartiment S3 [Elle gère l’accès aux fichiers, mais n’effectue pas de contrôle au niveau des colonnes du catalogue.]
- correct: B
- learning.reason: Avec les moteurs pris en charge, elles permettent de gérer les autorisations au niveau des tables et des colonnes.
- learning.concept: En plus des autorisations logiques du lac de données, vérifiez que les utilisateurs ne conservent pas par inadvertance un accès direct à S3.
### it
- title: Autorizzazioni a livello di tabella
- prompt: Devi esporre agli analisti che usano Athena solo alcune tabelle del catalogo e alcune colonne dello stesso data lake S3. Non concederai agli utenti l’accesso diretto ai dati originali in S3. Vuoi gestire centralmente le definizioni delle colonne senza copiarle.
- choices: A=Impostare per ogni colonna una condizione s3:GetObject nel ruolo IAM [Le autorizzazioni S3 non possono distinguere i campi all’interno di un singolo oggetto.] / B=Usare le autorizzazioni sui dati di Lake Formation [Insieme ai motori supportati, consentono di gestire le autorizzazioni a livello di tabella e di colonna.] / C=Abilitare la rotazione delle chiavi KMS [La gestione delle generazioni delle chiavi e la gestione dell’accesso a livello di colonna sono aspetti distinti.] / D=Usare solo una policy del bucket S3 [Gestisce l’accesso ai file, ma non effettua valutazioni a livello di colonna del catalogo.]
- correct: B
- learning.reason: Insieme ai motori supportati, consentono di gestire le autorizzazioni a livello di tabella e di colonna.
- learning.concept: Oltre alle autorizzazioni logiche del data lake, verifica che gli utenti non conservino inavvertitamente l’accesso diretto a S3.
### ko
- title: 테이블 단위 권한
- prompt: Athena를 사용하는 분석가에게 동일한 S3 데이터 레이크의 일부 카탈로그 테이블과 열만 공개해야 한다. 사용자에게 S3 원본 데이터에 대한 직접 액세스 권한은 부여하지 않는다. 열 정의를 복사하지 않고 중앙에서 관리하려고 한다.
- choices: A=열마다 IAM 역할에 s3:GetObject 조건 설정 [S3 권한으로는 하나의 객체 안에 있는 필드를 구분할 수 없다.] / B=Lake Formation 데이터 권한 사용 [지원되는 엔진과 연동하여 테이블 및 열 단위의 권한을 관리할 수 있다.] / C=KMS 키 로테이션 활성화 [키 세대 관리와 열 단위 액세스 관리는 서로 다른 문제다.] / D=S3 버킷 정책만 사용 [파일 액세스는 처리할 수 있지만 카탈로그의 열 단위로 판단하지는 않는다.]
- correct: B
- learning.reason: 지원되는 엔진과 연동하여 테이블 및 열 단위의 권한을 관리할 수 있다.
- learning.concept: 데이터 레이크의 논리적 권한과 더불어 사용자가 의도치 않게 S3에 직접 액세스할 수 있는 권한을 남겨 두지 않았는지 확인한다.
### pt
- title: Permissões no nível da tabela
- prompt: Você precisa disponibilizar aos analistas que usam o Athena apenas algumas tabelas do catálogo e colunas do mesmo data lake do S3. O acesso direto dos usuários aos dados originais no S3 não será concedido. Você deseja gerenciar as definições de colunas de forma centralizada, sem copiá-las.
- choices: A=Definir uma condição s3:GetObject na função do IAM para cada coluna [As permissões do S3 não conseguem distinguir campos dentro de um único objeto.] / B=Usar permissões de dados do Lake Formation [Em conjunto com mecanismos compatíveis, elas permitem gerenciar permissões no nível da tabela e da coluna.] / C=Ativar a rotação da chave do KMS [O gerenciamento de gerações de chaves e o gerenciamento de acesso no nível da coluna são questões diferentes.] / D=Usar somente uma política de bucket do S3 [Ela controla o acesso a arquivos, mas não faz avaliações no nível de coluna do catálogo.]
- correct: B
- learning.reason: Em conjunto com mecanismos compatíveis, elas permitem gerenciar permissões no nível da tabela e da coluna.
- learning.concept: Além das permissões lógicas do data lake, confirme que os usuários não mantêm inadvertidamente acesso direto ao S3.
### zh-CN
- title: 表级权限
- prompt: 需要向使用 Athena 的分析人员公开同一 S3 数据湖中的部分目录表和列。不向用户授予直接访问 S3 原始数据的权限，并且希望集中管理列定义而不进行复制。
- choices: A=为每一列设置 IAM 角色的 s3:GetObject 条件 [S3 权限无法区分单个对象中的字段。] / B=使用 Lake Formation 数据权限 [结合受支持的引擎，可以按表和列的粒度管理权限。] / C=启用 KMS 密钥轮换 [密钥版本管理与列级访问管理是不同的问题。] / D=仅使用 S3 存储桶策略 [这可以控制文件访问，但不会按目录列粒度进行判断。]
- correct: B
- learning.reason: 结合受支持的引擎，可以按表和列的粒度管理权限。
- learning.concept: 除数据湖的逻辑权限外，还要确认用户没有意外保留直接访问 S3 的权限。
### zh-TW
- title: 資料表層級的權限
- prompt: 需要向使用 Athena 的分析人員公開同一個 S3 資料湖中的部分目錄資料表和欄位。不授予使用者直接存取 S3 原始資料的權限，並希望集中管理欄位定義而不複製它們。
- choices: A=為每個欄位設定 IAM 角色的 s3:GetObject 條件 [S3 權限無法區分單一物件中的欄位。] / B=使用 Lake Formation 資料權限 [搭配支援的引擎，可以管理資料表和欄位層級的存取權限。] / C=啟用 KMS 金鑰輪換 [金鑰世代管理與欄位層級的存取管理是不同的事項。] / D=只使用 S3 儲存貯體政策 [可以處理檔案存取，但不會依目錄的欄位層級進行判斷。]
- correct: B
- learning.reason: 搭配支援的引擎，可以管理資料表和欄位層級的存取權限。
- learning.concept: 除了資料湖的邏輯權限外，也要確認使用者沒有意外保留直接存取 S3 的權限。

## dea-c01-practice-06@2 (correct D)

### ja
- title: 再生可能なストリーム
- prompt: 新しいKinesisコンシューマーを来月デプロイし、開始時点から遡って7日分をKinesis上で再読する。新機能のために別のストレージへ全件コピーする必要はない。今から何を設定するか。
- choices: A=Enhanced Fan-Outだけを有効にする [コンシューマーの読み取り帯域に関係し、保持期間は変えない。] / B=シャード数だけを増やす [処理容量には影響するが、期限切れレコードは保存しない。] / C=コンシューマーの開始位置をTRIM_HORIZONに変えるだけ [最古の保持レコードから読めるが、保持期限を超えたデータは回復しない。] / D=ストリームの保持期間を7日以上にする [保持期間内のシーケンスから新規コンシューマーが再読できる。]
- correct: D
- learning.reason: 保持期間内のシーケンスから新規コンシューマーが再読できる。
- learning.concept: 保持期間は再読できる範囲であり、コンシューマーの処理位置は別に管理する。
### en
- title: A Replayable Stream
- prompt: A new Kinesis consumer will be deployed next month, and it must reread seven days of data on Kinesis starting from the deployment point. There is no need to copy all records to separate storage for the new feature. What should be configured now?
- choices: A=Enable Enhanced Fan-Out only [This affects the consumer's read throughput but does not change the retention period.] / B=Increase only the number of shards [This affects processing capacity but does not retain expired records.] / C=Only change the consumer's starting position to TRIM_HORIZON [This can read from the oldest retained record, but it cannot recover data that has exceeded the retention period.] / D=Set the stream's retention period to at least seven days [A new consumer can reread records from sequence positions that remain within the retention period.]
- correct: D
- learning.reason: A new consumer can reread records from sequence positions that remain within the retention period.
- learning.concept: The retention period determines the range that can be reread, while the consumer's processing position is managed separately.
### de
- title: Ein wiederabspielbarer Stream
- prompt: Im nächsten Monat wird ein neuer Kinesis-Consumer bereitgestellt. Ab dem Bereitstellungszeitpunkt muss er sieben Tage an Daten in Kinesis rückwirkend erneut lesen können. Für die neue Funktion müssen nicht alle Datensätze in einen separaten Speicher kopiert werden. Was sollte jetzt konfiguriert werden?
- choices: A=Nur Enhanced Fan-Out aktivieren [Dies wirkt sich auf den Lesedurchsatz des Consumers aus, ändert aber nicht die Aufbewahrungsdauer.] / B=Nur die Anzahl der Shards erhöhen [Dies wirkt sich auf die Verarbeitungskapazität aus, bewahrt aber keine abgelaufenen Datensätze auf.] / C=Nur die Startposition des Consumers in TRIM_HORIZON ändern [Damit kann ab dem ältesten aufbewahrten Datensatz gelesen werden, Daten außerhalb der Aufbewahrungsdauer lassen sich jedoch nicht wiederherstellen.] / D=Die Aufbewahrungsdauer des Streams auf mindestens sieben Tage setzen [Ein neuer Consumer kann Datensätze anhand von Sequenzpositionen erneut lesen, die noch innerhalb der Aufbewahrungsdauer liegen.]
- correct: D
- learning.reason: Ein neuer Consumer kann Datensätze anhand von Sequenzpositionen erneut lesen, die noch innerhalb der Aufbewahrungsdauer liegen.
- learning.concept: Die Aufbewahrungsdauer bestimmt den erneut lesbaren Bereich, während die Verarbeitungsposition des Consumers separat verwaltet wird.
### es
- title: Un flujo que se puede reproducir
- prompt: El próximo mes se implementará un nuevo consumidor de Kinesis, que deberá volver a leer en Kinesis los datos de los últimos siete días a partir del momento de la implementación. Para la nueva funcionalidad no es necesario copiar todos los registros a otro almacenamiento. ¿Qué se debe configurar ahora?
- choices: A=Habilitar únicamente Enhanced Fan-Out [Esto afecta al rendimiento de lectura del consumidor, pero no cambia el periodo de retención.] / B=Aumentar únicamente el número de shards [Esto afecta a la capacidad de procesamiento, pero no conserva los registros caducados.] / C=Cambiar únicamente la posición inicial del consumidor a TRIM_HORIZON [Esto permite leer desde el registro retenido más antiguo, pero no puede recuperar datos cuyo periodo de retención haya vencido.] / D=Establecer el periodo de retención del flujo en al menos siete días [Un consumidor nuevo puede volver a leer los registros desde posiciones de secuencia que aún estén dentro del periodo de retención.]
- correct: D
- learning.reason: Un consumidor nuevo puede volver a leer los registros desde posiciones de secuencia que aún estén dentro del periodo de retención.
- learning.concept: El periodo de retención determina el intervalo que se puede volver a leer, mientras que la posición de procesamiento del consumidor se administra por separado.
### fr
- title: Un flux pouvant être relu
- prompt: Un nouveau consommateur Kinesis sera déployé le mois prochain et devra relire dans Kinesis sept jours de données en remontant à partir du moment du déploiement. Il n'est pas nécessaire de copier tous les enregistrements vers un autre stockage pour cette nouvelle fonctionnalité. Que faut-il configurer dès maintenant ?
- choices: A=Activer uniquement Enhanced Fan-Out [Cela concerne le débit de lecture du consommateur, mais ne modifie pas la période de rétention.] / B=Augmenter uniquement le nombre de shards [Cela influe sur la capacité de traitement, mais ne conserve pas les enregistrements arrivés à expiration.] / C=Modifier uniquement la position de départ du consommateur pour utiliser TRIM_HORIZON [Cela permet de lire depuis l'enregistrement conservé le plus ancien, mais ne permet pas de récupérer les données dont la période de rétention est dépassée.] / D=Définir la période de rétention du flux sur au moins sept jours [Un nouveau consommateur peut relire les enregistrements à partir de positions de séquence qui se trouvent encore dans la période de rétention.]
- correct: D
- learning.reason: Un nouveau consommateur peut relire les enregistrements à partir de positions de séquence qui se trouvent encore dans la période de rétention.
- learning.concept: La période de rétention détermine la plage pouvant être relue, tandis que la position de traitement du consommateur est gérée séparément.
### it
- title: Un flusso riproducibile
- prompt: Il mese prossimo verrà distribuito un nuovo consumer Kinesis, che dovrà rileggere in Kinesis i dati degli ultimi sette giorni a partire dal momento della distribuzione. Per la nuova funzionalità non è necessario copiare tutti i record in uno storage separato. Che cosa è necessario configurare ora?
- choices: A=Abilitare solo Enhanced Fan-Out [Questo influisce sulla velocità di lettura del consumer, ma non modifica il periodo di conservazione.] / B=Aumentare solo il numero di shard [Questo influisce sulla capacità di elaborazione, ma non conserva i record scaduti.] / C=Cambiare solo la posizione iniziale del consumer in TRIM_HORIZON [Consente di leggere dal record conservato più vecchio, ma non permette di recuperare i dati oltre il periodo di conservazione.] / D=Impostare il periodo di conservazione del flusso su almeno sette giorni [Un nuovo consumer può rileggere i record dalle posizioni di sequenza che rientrano ancora nel periodo di conservazione.]
- correct: D
- learning.reason: Un nuovo consumer può rileggere i record dalle posizioni di sequenza che rientrano ancora nel periodo di conservazione.
- learning.concept: Il periodo di conservazione determina l'intervallo che può essere riletto, mentre la posizione di elaborazione del consumer viene gestita separatamente.
### ko
- title: 재생 가능한 스트림
- prompt: 새 Kinesis 소비자를 다음 달에 배포할 예정이며, 배포 시점부터 Kinesis에서 7일간의 데이터를 거슬러 올라가 다시 읽어야 합니다. 새 기능을 위해 모든 레코드를 별도의 스토리지에 복사할 필요는 없습니다. 지금 무엇을 구성해야 합니까?
- choices: A=Enhanced Fan-Out만 활성화한다 [소비자의 읽기 처리량에는 영향을 주지만 보존 기간은 변경하지 않습니다.] / B=샤드 수만 늘린다 [처리 용량에는 영향을 주지만 만료된 레코드를 보존하지는 않습니다.] / C=소비자의 시작 위치만 TRIM_HORIZON으로 변경한다 [보존 중인 가장 오래된 레코드부터 읽을 수 있지만, 보존 기간이 지난 데이터는 복구할 수 없습니다.] / D=스트림의 보존 기간을 7일 이상으로 설정한다 [새 소비자는 보존 기간 내에 있는 시퀀스 위치의 레코드를 다시 읽을 수 있습니다.]
- correct: D
- learning.reason: 새 소비자는 보존 기간 내에 있는 시퀀스 위치의 레코드를 다시 읽을 수 있습니다.
- learning.concept: 보존 기간은 다시 읽을 수 있는 범위를 결정하고, 소비자의 처리 위치는 별도로 관리합니다.
### pt
- title: Um fluxo que pode ser reproduzido
- prompt: Um novo consumidor do Kinesis será implantado no próximo mês e deverá reler, no Kinesis, sete dias de dados retroativamente a partir do momento da implantação. Não é necessário copiar todos os registros para outro armazenamento para o novo recurso. O que deve ser configurado agora?
- choices: A=Habilitar somente o Enhanced Fan-Out [Isso afeta a taxa de leitura do consumidor, mas não altera o período de retenção.] / B=Aumentar somente o número de shards [Isso afeta a capacidade de processamento, mas não retém registros expirados.] / C=Alterar somente a posição inicial do consumidor para TRIM_HORIZON [Isso permite ler a partir do registro retido mais antigo, mas não recupera dados que ultrapassaram o período de retenção.] / D=Definir o período de retenção do fluxo como pelo menos sete dias [Um novo consumidor poderá reler registros a partir de posições de sequência que ainda estejam dentro do período de retenção.]
- correct: D
- learning.reason: Um novo consumidor poderá reler registros a partir de posições de sequência que ainda estejam dentro do período de retenção.
- learning.concept: O período de retenção define o intervalo que pode ser relido, enquanto a posição de processamento do consumidor é gerenciada separadamente.
### zh-CN
- title: 可重放的流
- prompt: 计划于下个月部署新的 Kinesis 消费者，并且必须从部署时点开始，回溯读取 Kinesis 中最近 7 天的数据。新功能不需要将所有记录复制到其他存储中。现在应配置什么？
- choices: A=仅启用 Enhanced Fan-Out [这会影响消费者的读取吞吐量，但不会改变保留期。] / B=仅增加分片数量 [这会影响处理容量，但不会保留已过期的记录。] / C=仅将消费者的起始位置改为 TRIM_HORIZON [这可以从最早的保留记录开始读取，但无法恢复超过保留期限的数据。] / D=将流的保留期设置为至少 7 天 [新消费者可以从仍处于保留期内的序列位置重新读取记录。]
- correct: D
- learning.reason: 新消费者可以从仍处于保留期内的序列位置重新读取记录。
- learning.concept: 保留期决定可重新读取的范围，而消费者的处理位置由其他机制单独管理。
### zh-TW
- title: 可重播的串流
- prompt: 計畫於下個月部署新的 Kinesis 取用者，並且必須從部署時點開始，回溯讀取 Kinesis 中最近 7 天的資料。新功能不需要將所有記錄複製到其他儲存體。現在應設定什麼？
- choices: A=只啟用 Enhanced Fan-Out [這會影響取用者的讀取輸送量，但不會改變保留期間。] / B=只增加碎片數量 [這會影響處理容量，但不會保留已過期的記錄。] / C=只將取用者的開始位置變更為 TRIM_HORIZON [這可以從最早的保留記錄開始讀取，但無法復原超過保留期限的資料。] / D=將串流的保留期間設定為至少 7 天 [新的取用者可以從仍在保留期間內的序列位置重新讀取記錄。]
- correct: D
- learning.reason: 新的取用者可以從仍在保留期間內的序列位置重新讀取記錄。
- learning.concept: 保留期間決定可重新讀取的範圍，而取用者的處理位置則由其他機制個別管理。

## dea-c01-practice-07@1 (correct B)

### ja
- title: 同一キーへの順不同更新
- prompt: ソースの変更イベントをApache Icebergへ取り込む。主キーが重複し順不同で到着し、各行にはソース側の単調増加シーケンスがある。古い再配送で更新後の値を巻き戻さないにはどうするか。
- choices: A=キーだけで重複排除し、最初に到着した変更を採用する [後から届く正当な変更を捨ててしまう。] / B=ステージングでキーごとに最大シーケンスを残し、既存のシーケンスより新しいときだけMERGEで更新する [同一バッチ内の競合とバッチ間の古い再配送の両方を扱える。] / C=毎回すべてINSERTし、読み手のクエリに変更を加えない [同じキーの旧値と新値を読み手が区別できない。] / D=受信時刻が最新のレコードを無条件で反映する [最新の到着がソースの最新変更とは限らない。]
- correct: B
- learning.reason: 同一バッチ内の競合とバッチ間の古い再配送の両方を扱える。
- learning.concept: 処理時刻と業務上の更新順を分け、対象行に適用した版を保持する。
### en
- title: Out-of-Order Updates for the Same Key
- prompt: Source change events are ingested into Apache Iceberg. Primary keys can be duplicated, events can arrive out of order, and each row has a monotonically increasing sequence from the source. How can you prevent an old redelivery from rolling back a newer value?
- choices: A=Deduplicate using only the key and accept the first change to arrive [This would discard valid changes that arrive later.] / B=In staging, retain the maximum sequence for each key and update with MERGE only when it is newer than the existing sequence [This handles both conflicts within the same batch and old redeliveries across batches.] / C=INSERT everything each time and make no changes to reader queries [Readers would not be able to distinguish the old and new values for the same key.] / D=Unconditionally apply the record with the latest reception time [The latest arrival is not necessarily the latest change in the source.]
- correct: B
- learning.reason: This handles both conflicts within the same batch and old redeliveries across batches.
- learning.concept: Separate processing time from business update order, and retain the version applied to each target row.
### de
- title: Ungeordnete Aktualisierungen für denselben Schlüssel
- prompt: Änderungsereignisse aus einer Quelle werden in Apache Iceberg aufgenommen. Primärschlüssel können doppelt vorkommen, Ereignisse können ungeordnet eintreffen, und jede Zeile enthält eine monoton steigende Sequenz aus der Quelle. Wie lässt sich verhindern, dass eine alte erneute Zustellung einen aktualisierten Wert zurücksetzt?
- choices: A=Nur anhand des Schlüssels deduplizieren und die zuerst eingetroffene Änderung übernehmen [Dadurch würden später eingetroffene gültige Änderungen verworfen.] / B=Im Staging-Bereich pro Schlüssel die maximale Sequenz beibehalten und nur dann mit MERGE aktualisieren, wenn sie neuer als die vorhandene Sequenz ist [Damit lassen sich sowohl Konflikte innerhalb eines Batches als auch alte erneute Zustellungen zwischen Batches behandeln.] / C=Jedes Mal alles mit INSERT einfügen und die Abfragen der Lesenden nicht ändern [Lesende könnten alte und neue Werte desselben Schlüssels nicht unterscheiden.] / D=Bedingungslos den Datensatz mit der neuesten Empfangszeit übernehmen [Die zuletzt eingetroffene Änderung ist nicht zwangsläufig die neueste Änderung in der Quelle.]
- correct: B
- learning.reason: Damit lassen sich sowohl Konflikte innerhalb eines Batches als auch alte erneute Zustellungen zwischen Batches behandeln.
- learning.concept: Verarbeitungszeit und fachliche Aktualisierungsreihenfolge müssen getrennt werden; außerdem muss die auf die Zielzeile angewendete Version gespeichert werden.
### es
- title: Actualizaciones desordenadas para la misma clave
- prompt: Los eventos de cambios de origen se incorporan a Apache Iceberg. Las claves principales pueden estar duplicadas, los eventos pueden llegar desordenados y cada fila contiene una secuencia monótonamente creciente proporcionada por el origen. ¿Cómo se puede evitar que una redistribución antigua revierta un valor actualizado?
- choices: A=Eliminar duplicados usando solo la clave y aceptar el primer cambio que llegue [Esto descartaría cambios válidos que llegaran más tarde.] / B=En la zona de preparación, conservar la secuencia máxima para cada clave y actualizar con MERGE solo cuando sea más reciente que la secuencia existente [Esto gestiona tanto los conflictos dentro del mismo lote como las redistribuciones antiguas entre lotes.] / C=Ejecutar INSERT para todo en cada ocasión y no modificar las consultas de los lectores [Los lectores no podrían distinguir entre el valor antiguo y el nuevo de la misma clave.] / D=Aplicar siempre el registro con la hora de recepción más reciente [La llegada más reciente no tiene por qué ser el cambio más reciente en el origen.]
- correct: B
- learning.reason: Esto gestiona tanto los conflictos dentro del mismo lote como las redistribuciones antiguas entre lotes.
- learning.concept: Hay que separar la hora de procesamiento del orden de actualización del negocio y conservar la versión aplicada a cada fila de destino.
### fr
- title: Mises à jour dans le désordre pour une même clé
- prompt: Les événements de modification de la source sont ingérés dans Apache Iceberg. Les clés primaires peuvent être dupliquées, les événements peuvent arriver dans le désordre et chaque ligne contient une séquence monotone croissante fournie par la source. Comment empêcher une ancienne nouvelle livraison de rétablir une valeur mise à jour ?
- choices: A=Dédupliquer uniquement à l'aide de la clé et retenir la première modification arrivée [Cela supprimerait des modifications valides arrivées ultérieurement.] / B=Dans la zone de préparation, conserver la séquence maximale pour chaque clé et effectuer la mise à jour avec MERGE uniquement lorsqu'elle est plus récente que la séquence existante [Cette méthode traite à la fois les conflits au sein d'un même lot et les anciennes nouvelles livraisons entre les lots.] / C=Exécuter INSERT pour tous les enregistrements à chaque fois et ne modifier aucune requête des lecteurs [Les lecteurs ne pourraient pas distinguer l'ancienne valeur de la nouvelle pour une même clé.] / D=Appliquer systématiquement l'enregistrement dont l'heure de réception est la plus récente [L'arrivée la plus récente ne correspond pas forcément à la modification la plus récente dans la source.]
- correct: B
- learning.reason: Cette méthode traite à la fois les conflits au sein d'un même lot et les anciennes nouvelles livraisons entre les lots.
- learning.concept: Il faut distinguer l'heure de traitement de l'ordre des mises à jour métier et conserver la version appliquée à chaque ligne cible.
### it
- title: Aggiornamenti fuori ordine per la stessa chiave
- prompt: Gli eventi di modifica dell'origine vengono acquisiti in Apache Iceberg. Le chiavi primarie possono essere duplicate, gli eventi possono arrivare fuori ordine e ogni riga contiene una sequenza monotonicamente crescente fornita dall'origine. Come si può impedire che una vecchia nuova consegna riporti indietro un valore aggiornato?
- choices: A=Deduplicare usando solo la chiave e adottare la prima modifica arrivata [In questo modo verrebbero scartate modifiche valide arrivate successivamente.] / B=Nella fase di staging, mantenere la sequenza massima per ogni chiave e aggiornare con MERGE solo quando è più recente della sequenza esistente [Questo gestisce sia i conflitti all'interno dello stesso batch sia le vecchie nuove consegne tra batch diversi.] / C=Eseguire INSERT ogni volta per tutti i record e non modificare le query dei lettori [I lettori non potrebbero distinguere il valore precedente da quello nuovo per la stessa chiave.] / D=Applicare incondizionatamente il record con l'ora di ricezione più recente [L'arrivo più recente non è necessariamente la modifica più recente nell'origine.]
- correct: B
- learning.reason: Questo gestisce sia i conflitti all'interno dello stesso batch sia le vecchie nuove consegne tra batch diversi.
- learning.concept: È necessario separare l'ora di elaborazione dall'ordine degli aggiornamenti di business e conservare la versione applicata a ogni riga di destinazione.
### ko
- title: 동일 키에 대한 순서가 뒤섞인 업데이트
- prompt: 소스 변경 이벤트를 Apache Iceberg로 수집합니다. 기본 키가 중복될 수 있고 이벤트가 순서 없이 도착하며, 각 행에는 소스 측의 단조 증가 시퀀스가 있습니다. 오래된 재전송으로 업데이트된 값이 되돌아가지 않게 하려면 어떻게 해야 합니까?
- choices: A=키만으로 중복을 제거하고 가장 먼저 도착한 변경을 적용한다 [나중에 도착하는 유효한 변경을 버리게 됩니다.] / B=스테이징에서 키별 최대 시퀀스를 유지하고, 기존 시퀀스보다 새로울 때만 MERGE로 업데이트한다 [동일한 배치 내의 충돌과 배치 간 오래된 재전송을 모두 처리할 수 있습니다.] / C=매번 모두 INSERT하고 읽는 쪽의 쿼리는 변경하지 않는다 [읽는 쪽에서 동일한 키의 이전 값과 새 값을 구분할 수 없습니다.] / D=수신 시간이 가장 최신인 레코드를 무조건 적용한다 [가장 늦게 도착한 레코드가 소스의 최신 변경이라는 보장은 없습니다.]
- correct: B
- learning.reason: 동일한 배치 내의 충돌과 배치 간 오래된 재전송을 모두 처리할 수 있습니다.
- learning.concept: 처리 시간과 업무상 업데이트 순서를 분리하고, 대상 행에 적용된 버전을 보존해야 합니다.
### pt
- title: Atualizações fora de ordem para a mesma chave
- prompt: Eventos de alteração da origem são ingeridos no Apache Iceberg. As chaves primárias podem se repetir, os eventos podem chegar fora de ordem e cada linha contém uma sequência monotonicamente crescente fornecida pela origem. Como impedir que uma redistribuição antiga reverta um valor atualizado?
- choices: A=Deduplicar usando somente a chave e aceitar a primeira alteração que chegar [Isso descartaria alterações válidas que chegassem depois.] / B=Na preparação, manter a sequência máxima por chave e atualizar com MERGE somente quando ela for mais nova que a sequência existente [Isso trata tanto conflitos no mesmo lote quanto redistribuições antigas entre lotes.] / C=Executar INSERT de tudo a cada vez e não alterar as consultas dos leitores [Os leitores não conseguiriam distinguir os valores antigo e novo da mesma chave.] / D=Aplicar incondicionalmente o registro com o horário de recebimento mais recente [A chegada mais recente não é necessariamente a alteração mais recente na origem.]
- correct: B
- learning.reason: Isso trata tanto conflitos no mesmo lote quanto redistribuições antigas entre lotes.
- learning.concept: Separe o horário de processamento da ordem das atualizações de negócio e mantenha a versão aplicada a cada linha de destino.
### zh-CN
- title: 同一键的乱序更新
- prompt: 将源系统的变更事件摄取到 Apache Iceberg。主键可能重复，事件可能乱序到达，并且每一行都包含源系统提供的单调递增序列号。如何防止较早的重新传递将更新后的值回滚？
- choices: A=仅按键去重，并采用最先到达的变更 [这会丢弃后来到达的有效变更。] / B=在暂存区按键保留最大序列号，并且仅在其大于现有序列号时通过 MERGE 更新 [这既能处理同一批次内的冲突，也能处理批次之间的旧重新传递。] / C=每次都执行 INSERT，并且不修改读取方的查询 [读取方无法区分同一键的旧值和新值。] / D=无条件应用接收时间最新的记录 [最新到达的记录不一定是源系统中最新的变更。]
- correct: B
- learning.reason: 这既能处理同一批次内的冲突，也能处理批次之间的旧重新传递。
- learning.concept: 应将处理时间与业务更新顺序分开，并保留应用到目标行的版本。
### zh-TW
- title: 相同索引鍵的亂序更新
- prompt: 將來源系統的變更事件擷取至 Apache Iceberg。主索引鍵可能重複，事件可能以亂序抵達，而且每一列都包含來源系統提供的單調遞增序列。如何防止較舊的重新傳遞將更新後的值回復？
- choices: A=只依索引鍵去重，並採用最先抵達的變更 [這會捨棄稍後抵達的有效變更。] / B=在暫存區依索引鍵保留最大序列，並且只有在序列比現有值新時才使用 MERGE 更新 [這可以同時處理相同批次內的衝突，以及不同批次之間較舊的重新傳遞。] / C=每次都執行 INSERT，且不修改讀取端的查詢 [讀取端將無法區分相同索引鍵的舊值與新值。] / D=無條件套用接收時間最新的記錄 [最後抵達的記錄不一定是來源系統中最新的變更。]
- correct: B
- learning.reason: 這可以同時處理相同批次內的衝突，以及不同批次之間較舊的重新傳遞。
- learning.concept: 應將處理時間與業務更新順序分開，並保留套用至目標資料列的版本。

## dea-c01-practice-08@1 (correct D)

### ja
- title: 遅延到着するストリーム集計
- prompt: クリックを5分窓で集計する。イベントには発生時刻があり、ほとんどは2分以内に届く。少数の極端な遅延は別途点検し、障害再開時も状態を復元したい。
- choices: A=ストリーム保持期間だけを延ばす [再読可能性は増すが、窓の時刻や状態復元の設定は別である。] / B=ウォーターマークを使わず、窓を永久に開いておく [いつ結果が確定するか制御できず状態も増え続ける。] / C=到着時刻で窓を作り、受信時刻順で全件を加算する [遅れて到着したイベントが本来の窓と異なる窓に入る。] / D=Flinkのイベント時間とウォーターマークを設定し、遅延イベントの別出力とチェックポイントを構成する [発生時刻で窓を閉じ、閾値外を点検でき、状態を復元できる。]
- correct: D
- learning.reason: 発生時刻で窓を閉じ、閾値外を点検でき、状態を復元できる。
- learning.concept: イベント時間、許容遅延、状態のチェックポイントは異なる制御である。
### en
- title: Stream Aggregation with Late Arrivals
- prompt: Clicks are aggregated in five-minute windows. Each event has an occurrence time, and most events arrive within two minutes. A small number of extremely late events will be inspected separately, and state must be restored after a failure or restart.
- choices: A=Only extend the stream's retention period [This increases rereadability, but window timing and state-recovery settings are separate concerns.] / B=Keep the windows open indefinitely without using watermarks [There would be no control over when results become final, and state would continue to grow.] / C=Create windows by arrival time and add all records in reception-time order [Late events would be placed in windows different from their intended event-time windows.] / D=Configure Flink event time and watermarks, and set up a separate output for late events and checkpoints [This closes windows based on occurrence time, allows events beyond the threshold to be inspected, and enables state recovery.]
- correct: D
- learning.reason: This closes windows based on occurrence time, allows events beyond the threshold to be inspected, and enables state recovery.
- learning.concept: Event time, allowed lateness, and state checkpoints are separate controls.
### de
- title: Stream-Aggregation mit verspäteten Ereignissen
- prompt: Klicks werden in Fünf-Minuten-Fenstern aggregiert. Jedes Ereignis besitzt eine Ereigniszeit, und die meisten Ereignisse treffen innerhalb von zwei Minuten ein. Eine kleine Anzahl extrem verspäteter Ereignisse wird separat geprüft, und der Zustand muss nach einem Ausfall oder Neustart wiederhergestellt werden können.
- choices: A=Nur die Aufbewahrungsdauer des Streams verlängern [Dadurch wird der erneut lesbare Bereich größer, aber Fensterzeit und Einstellungen zur Zustandswiederherstellung sind davon getrennte Aspekte.] / B=Keine Watermarks verwenden und das Fenster dauerhaft offen halten [Es gäbe keine Kontrolle darüber, wann Ergebnisse endgültig werden, und der Zustand würde weiter anwachsen.] / C=Fenster anhand der Ankunftszeit erstellen und alle Datensätze in Empfangszeit-Reihenfolge addieren [Verspätete Ereignisse würden in andere Fenster gelangen als in die Fenster, die ihrer Ereigniszeit entsprechen.] / D=Flink-Ereigniszeit und Watermarks konfigurieren sowie eine separate Ausgabe für verspätete Ereignisse und Checkpoints einrichten [Damit werden Fenster anhand der Ereigniszeit geschlossen, Ereignisse außerhalb des Schwellenwerts können geprüft werden und der Zustand kann wiederhergestellt werden.]
- correct: D
- learning.reason: Damit werden Fenster anhand der Ereigniszeit geschlossen, Ereignisse außerhalb des Schwellenwerts können geprüft werden und der Zustand kann wiederhergestellt werden.
- learning.concept: Ereigniszeit, zulässige Verspätung und Zustands-Checkpoints sind unterschiedliche Steuerungen.
### es
- title: Agregación de flujo con llegadas tardías
- prompt: Los clics se agregan en ventanas de cinco minutos. Cada evento tiene una hora de ocurrencia y la mayoría llega en un plazo de dos minutos. Una pequeña cantidad de eventos extremadamente tardíos se revisará por separado, y el estado debe poder restaurarse después de un fallo o reinicio.
- choices: A=Ampliar únicamente el periodo de retención del flujo [Esto aumenta la posibilidad de volver a leer los datos, pero el tiempo de las ventanas y la recuperación del estado son configuraciones distintas.] / B=No usar marcas de agua y mantener la ventana abierta indefinidamente [No habría control sobre cuándo se finalizan los resultados y el estado seguiría creciendo.] / C=Crear ventanas según la hora de llegada y sumar todos los registros en orden de recepción [Los eventos tardíos se incluirían en niveles de acceso distintos de los que corresponden a su tiempo de evento.] / D=Configurar el tiempo de evento y las marcas de agua de Flink, además de una salida independiente para los eventos tardíos y puntos de control [Esto cierra las ventanas según la hora de ocurrencia, permite revisar los eventos que superen el umbral y permite restaurar el estado.]
- correct: D
- learning.reason: Esto cierra las ventanas según la hora de ocurrencia, permite revisar los eventos que superen el umbral y permite restaurar el estado.
- learning.concept: El tiempo de evento, el retraso permitido y los puntos de control del estado son controles distintos.
### fr
- title: Agrégation de flux avec des arrivées tardives
- prompt: Les clics sont agrégés dans des fenêtres de cinq minutes. Chaque événement possède une heure d'occurrence et la plupart arrivent dans les deux minutes. Un petit nombre d'événements extrêmement tardifs sera inspecté séparément, et l'état doit pouvoir être restauré après une défaillance ou un redémarrage.
- choices: A=Prolonger uniquement la période de rétention du flux [Cela augmente la possibilité de relire les données, mais le temps des fenêtres et les paramètres de restauration de l'état sont des sujets distincts.] / B=Ne pas utiliser de filigranes et laisser la fenêtre ouverte indéfiniment [Il serait impossible de contrôler le moment où les résultats deviennent définitifs, et l'état continuerait de croître.] / C=Créer les fenêtres selon l'heure d'arrivée et additionner tous les enregistrements dans l'ordre de réception [Les événements arrivés en retard seraient placés dans des fenêtres différentes de celles correspondant à leur temps d'événement.] / D=Configurer le temps d'événement et les filigranes de Flink, ainsi qu'une sortie distincte pour les événements tardifs et des points de contrôle [Cette configuration ferme les fenêtres selon l'heure d'occurrence, permet d'inspecter les événements dépassant le seuil et permet de restaurer l'état.]
- correct: D
- learning.reason: Cette configuration ferme les fenêtres selon l'heure d'occurrence, permet d'inspecter les événements dépassant le seuil et permet de restaurer l'état.
- learning.concept: Le temps d'événement, le retard autorisé et les points de contrôle de l'état sont des contrôles distincts.
### it
- title: Aggregazione di flussi con arrivi in ritardo
- prompt: I clic vengono aggregati in finestre di cinque minuti. Ogni evento ha un'ora di occorrenza e la maggior parte arriva entro due minuti. Un piccolo numero di eventi estremamente in ritardo verrà controllato separatamente e lo stato deve poter essere ripristinato dopo un errore o un riavvio.
- choices: A=Estendere solo il periodo di conservazione del flusso [Questo aumenta la possibilità di rileggere i dati, ma il tempo delle finestre e le impostazioni per il ripristino dello stato sono aspetti distinti.] / B=Non usare watermark e lasciare la finestra aperta indefinitamente [Non sarebbe possibile controllare quando i risultati diventano definitivi e lo stato continuerebbe a crescere.] / C=Creare le finestre in base all'ora di arrivo e sommare tutti i record nell'ordine di ricezione [Gli eventi arrivati in ritardo finirebbero in finestre diverse da quelle corrispondenti al loro tempo dell'evento.] / D=Configurare il tempo dell'evento e i watermark di Flink, oltre a un output separato per gli eventi in ritardo e ai checkpoint [In questo modo le finestre vengono chiuse in base all'ora di occorrenza, gli eventi oltre la soglia possono essere controllati e lo stato può essere ripristinato.]
- correct: D
- learning.reason: In questo modo le finestre vengono chiuse in base all'ora di occorrenza, gli eventi oltre la soglia possono essere controllati e lo stato può essere ripristinato.
- learning.concept: Il tempo dell'evento, il ritardo consentito e i checkpoint dello stato sono controlli distinti.
### ko
- title: 지연 도착 스트림 집계
- prompt: 클릭 이벤트를 5분 윈도우로 집계합니다. 이벤트에는 발생 시간이 있고 대부분 2분 이내에 도착합니다. 극도로 지연된 소수의 이벤트는 별도로 점검하며, 장애 또는 재시작 후에도 상태를 복원해야 합니다.
- choices: A=스트림 보존 기간만 연장한다 [다시 읽을 수 있는 범위는 늘어나지만 윈도우 시간과 상태 복구 설정은 별개의 문제입니다.] / B=워터마크를 사용하지 않고 윈도우를 영구적으로 열어 둔다 [결과가 언제 확정되는지 제어할 수 없고 상태도 계속 증가합니다.] / C=도착 시간으로 윈도우를 만들고 수신 시간 순서로 모든 레코드를 더한다 [늦게 도착한 이벤트가 원래의 이벤트 시간에 해당하는 윈도우와 다른 윈도우에 들어갑니다.] / D=Flink 이벤트 시간과 워터마크를 구성하고, 지연 이벤트용 별도 출력과 체크포인트를 설정한다 [발생 시간을 기준으로 윈도우를 닫고, 임계값을 초과한 이벤트를 점검하며, 상태를 복원할 수 있습니다.]
- correct: D
- learning.reason: 발생 시간을 기준으로 윈도우를 닫고, 임계값을 초과한 이벤트를 점검하며, 상태를 복원할 수 있습니다.
- learning.concept: 이벤트 시간, 허용 지연 시간, 상태 체크포인트는 서로 다른 제어 기능입니다.
### pt
- title: Agregação de fluxo com chegadas atrasadas
- prompt: Os cliques são agregados em janelas de cinco minutos. Cada evento tem um horário de ocorrência, e a maioria chega em até dois minutos. Um pequeno número de eventos extremamente atrasados será verificado separadamente, e o estado deverá ser restaurado após uma falha ou reinicialização.
- choices: A=Estender somente o período de retenção do fluxo [Isso aumenta a possibilidade de releitura, mas o horário das janelas e as configurações de recuperação de estado são questões separadas.] / B=Não usar marcas d'água e manter a janela aberta indefinidamente [Não seria possível controlar quando os resultados se tornam definitivos, e o estado continuaria crescendo.] / C=Criar janelas pelo horário de chegada e somar todos os registros na ordem de recebimento [Os eventos atrasados seriam colocados em janelas diferentes daquelas determinadas por seu horário de evento.] / D=Configurar o tempo de evento e as marcas d'água do Flink, além de uma saída separada para eventos atrasados e checkpoints [Isso fecha as janelas pelo horário de ocorrência, permite verificar eventos além do limite e possibilita restaurar o estado.]
- correct: D
- learning.reason: Isso fecha as janelas pelo horário de ocorrência, permite verificar eventos além do limite e possibilita restaurar o estado.
- learning.concept: Tempo de evento, atraso permitido e checkpoints de estado são controles distintos.
### zh-CN
- title: 迟到事件的流聚合
- prompt: 按 5 分钟窗口聚合点击事件。每个事件都有发生时间，大多数事件会在 2 分钟内到达。少量极端迟到的事件将单独检查，并且在发生故障或重启后必须恢复状态。
- choices: A=仅延长流的保留期 [这会增加可重新读取的范围，但窗口时间和状态恢复设置是另外的问题。] / B=不使用水位线，让窗口永久保持打开 [无法控制结果何时最终确定，状态也会持续增长。] / C=按到达时间创建窗口，并按接收时间顺序累加所有记录 [迟到事件会被放入与其事件时间应属窗口不同的窗口。] / D=配置 Flink 事件时间和水位线，并为迟到事件设置单独输出和检查点 [这会按发生时间关闭窗口，使超出阈值的事件能够被检查，并支持状态恢复。]
- correct: D
- learning.reason: 这会按发生时间关闭窗口，使超出阈值的事件能够被检查，并支持状态恢复。
- learning.concept: 事件时间、允许的延迟和状态检查点是不同的控制机制。
### zh-TW
- title: 延遲抵達事件的串流彙總
- prompt: 以 5 分鐘視窗彙總點擊事件。每個事件都有發生時間，大多數事件會在 2 分鐘內抵達。少量極度延遲的事件會另外檢查，而且在發生故障或重新啟動時必須還原狀態。
- choices: A=只延長串流的保留期間 [這會增加可重新讀取的範圍，但視窗時間與狀態復原設定是不同的問題。] / B=不使用水位線，讓視窗永久保持開啟 [無法控制結果何時確定，狀態也會持續增加。] / C=依抵達時間建立視窗，並依接收時間順序累加所有記錄 [延遲抵達的事件會被放入不同於其原本事件時間所屬的視窗。] / D=設定 Flink 事件時間與水位線，並為延遲事件設定個別輸出及檢查點 [這會依發生時間關閉視窗，讓超過閾值的事件可供檢查，並能還原狀態。]
- correct: D
- learning.reason: 這會依發生時間關閉視窗，讓超過閾值的事件可供檢查，並能還原狀態。
- learning.concept: 事件時間、允許的延遲與狀態檢查點是不同的控制機制。

## dea-c01-practice-09@1 (correct B)

### ja
- title: 大規模結合の再分散を減らす
- prompt: Redshiftで数十億行の販売明細と数億行の顧客イベントを頻繁に顧客IDで結合する。顧客IDは均等に分布し、片方を全ノードへ複製する余裕はない。
- choices: A=両テーブルのソートキーだけを顧客IDにする [並び順の調整ではノード間の配置は一致しない。] / B=両テーブルで顧客IDを分散キーにする [結合キーが同じ行を同じスライスへ配置し、結合時の再分散を抑えられる。] / C=大きい方にALL分散を使う [全ノードへの複製を避ける要件に反する。] / D=両テーブルをEVEN分散にする [均等な配置は得られるが、同じキーの行が同じ場所にある保証はない。]
- correct: B
- learning.reason: 結合キーが同じ行を同じスライスへ配置し、結合時の再分散を抑えられる。
- learning.concept: 分散キーはノード間の再配布、ソートキーは読み飛ばしや処理順に関わる。
### en
- title: Reducing Redistribution for Large Joins
- prompt: In Redshift, sales detail data with tens of billions of rows is frequently joined with customer event data with hundreds of millions of rows by customer ID. Customer IDs are evenly distributed, and there is not enough capacity to replicate either table to every node.
- choices: A=Use customer ID only as the sort key for both tables [Changing sort order does not make the data placement match across nodes.] / B=Use customer ID as the distribution key for both tables [Rows with the same join key are placed on the same slice, reducing redistribution during the join.] / C=Use ALL distribution for the larger table [This conflicts with the requirement to avoid replication to every node.] / D=Use EVEN distribution for both tables [This provides even placement but does not guarantee that rows with the same key are colocated.]
- correct: B
- learning.reason: Rows with the same join key are placed on the same slice, reducing redistribution during the join.
- learning.concept: Distribution keys affect redistribution across nodes, while sort keys affect data skipping and processing order.
### de
- title: Redistribution bei großen Joins reduzieren
- prompt: In Redshift werden Verkaufsdetaildaten mit mehreren Dutzend Milliarden Zeilen häufig anhand der Kunden-ID mit Kundendaten zu Ereignissen mit mehreren hundert Millionen Zeilen verknüpft. Die Kunden-IDs sind gleichmäßig verteilt, und es gibt nicht genügend Kapazität, um eine der Tabellen auf jeden Knoten zu replizieren.
- choices: A=Die Kunden-ID für beide Tabellen nur als Sortierschlüssel verwenden [Eine Änderung der Sortierreihenfolge sorgt nicht für eine übereinstimmende Datenplatzierung auf den Knoten.] / B=Die Kunden-ID für beide Tabellen als Verteilungsschlüssel verwenden [Zeilen mit demselben Join-Schlüssel werden auf demselben Slice platziert, wodurch die Redistribution während des Joins reduziert wird.] / C=Für die größere Tabelle die ALL-Verteilung verwenden [Dies widerspricht der Anforderung, eine Replikation auf jeden Knoten zu vermeiden.] / D=Für beide Tabellen die EVEN-Verteilung verwenden [Dies sorgt für eine gleichmäßige Platzierung, garantiert aber nicht, dass Zeilen mit demselben Schlüssel am selben Ort liegen.]
- correct: B
- learning.reason: Zeilen mit demselben Join-Schlüssel werden auf demselben Slice platziert, wodurch die Redistribution während des Joins reduziert wird.
- learning.concept: Verteilungsschlüssel beeinflussen die Umverteilung zwischen Knoten, während Sortierschlüssel Datensprünge und die Verarbeitungsreihenfolge beeinflussen.
### es
- title: Reducir la redistribución en uniones grandes
- prompt: En Redshift, los datos de detalle de ventas, con decenas de miles de millones de filas, se unen con frecuencia por ID de cliente a datos de eventos de clientes, con cientos de millones de filas. Los ID de cliente están distribuidos uniformemente y no hay capacidad suficiente para replicar ninguna de las tablas en todos los nodos.
- choices: A=Usar el ID de cliente únicamente como clave de ordenación en ambas tablas [Cambiar el orden de clasificación no hace coincidir la ubicación de los datos entre los nodos.] / B=Usar el ID de cliente como clave de distribución en ambas tablas [Las filas con la misma clave de unión se colocan en el mismo slice, lo que reduce la redistribución durante la unión.] / C=Usar la distribución ALL para la tabla más grande [Esto contradice el requisito de evitar la replicación en todos los nodos.] / D=Usar la distribución EVEN en ambas tablas [Esto proporciona una ubicación uniforme, pero no garantiza que las filas con la misma clave estén colocadas juntas.]
- correct: B
- learning.reason: Las filas con la misma clave de unión se colocan en el mismo slice, lo que reduce la redistribución durante la unión.
- learning.concept: Las claves de distribución afectan a la redistribución entre nodos, mientras que las claves de ordenación afectan al salto de datos y al orden de procesamiento.
### fr
- title: Réduire la redistribution lors de grandes jointures
- prompt: Dans Redshift, des données détaillées de ventes comportant des dizaines de milliards de lignes sont fréquemment jointes à des données d'événements clients comportant des centaines de millions de lignes à l'aide de l'ID client. Les ID client sont répartis uniformément et la capacité ne permet pas de répliquer l'une ou l'autre table sur tous les nœuds.
- choices: A=Utiliser uniquement l'ID client comme clé de tri pour les deux tables [Modifier l'ordre de tri ne fait pas correspondre le placement des données entre les nœuds.] / B=Utiliser l'ID client comme clé de distribution pour les deux tables [Les lignes ayant la même clé de jointure sont placées sur le même slice, ce qui réduit la redistribution lors de la jointure.] / C=Utiliser la distribution ALL pour la table la plus volumineuse [Cela contredit l'exigence d'éviter la réplication sur tous les nœuds.] / D=Utiliser la distribution EVEN pour les deux tables [Cela assure un placement uniforme, mais ne garantit pas que les lignes ayant la même clé soient colocalisées.]
- correct: B
- learning.reason: Les lignes ayant la même clé de jointure sont placées sur le même slice, ce qui réduit la redistribution lors de la jointure.
- learning.concept: Les clés de distribution influent sur la redistribution entre les nœuds, tandis que les clés de tri influent sur l'élimination de données et l'ordre de traitement.
### it
- title: Ridurre la ridistribuzione per join di grandi dimensioni
- prompt: In Redshift, i dati di dettaglio delle vendite, con decine di miliardi di righe, vengono uniti frequentemente tramite l'ID cliente ai dati degli eventi cliente, con centinaia di milioni di righe. Gli ID cliente sono distribuiti uniformemente e non c'è capacità sufficiente per replicare una delle tabelle su tutti i nodi.
- choices: A=Usare l'ID cliente solo come chiave di ordinamento per entrambe le tabelle [La modifica dell'ordine di ordinamento non rende uguale la posizione dei dati tra i nodi.] / B=Usare l'ID cliente come chiave di distribuzione per entrambe le tabelle [Le righe con la stessa chiave di join vengono collocate nello stesso slice, riducendo la ridistribuzione durante il join.] / C=Usare la distribuzione ALL per la tabella più grande [Questo contraddice il requisito di evitare la replica su tutti i nodi.] / D=Usare la distribuzione EVEN per entrambe le tabelle [Questo garantisce una collocazione uniforme, ma non assicura che le righe con la stessa chiave siano collocate nello stesso punto.]
- correct: B
- learning.reason: Le righe con la stessa chiave di join vengono collocate nello stesso slice, riducendo la ridistribuzione durante il join.
- learning.concept: Le chiavi di distribuzione influenzano la ridistribuzione tra i nodi, mentre le chiavi di ordinamento influenzano il data skipping e l'ordine di elaborazione.
### ko
- title: 대규모 조인의 재분산 줄이기
- prompt: Redshift에서 수백억 행의 판매 상세 데이터와 수억 행의 고객 이벤트 데이터를 고객 ID로 자주 조인합니다. 고객 ID는 균등하게 분포하며, 어느 한 테이블도 모든 노드에 복제할 여유가 없습니다.
- choices: A=두 테이블에서 고객 ID만 정렬 키로 사용한다 [정렬 순서를 조정해도 노드 간 데이터 배치가 일치하지는 않습니다.] / B=두 테이블에서 고객 ID를 분산 키로 사용한다 [동일한 조인 키를 가진 행을 동일한 슬라이스에 배치하여 조인 시 재분산을 줄일 수 있습니다.] / C=큰 테이블에 ALL 분산을 사용한다 [모든 노드에 복제하지 않아야 한다는 요구 사항에 어긋납니다.] / D=두 테이블을 EVEN 분산으로 설정한다 [균등한 배치는 가능하지만 동일한 키의 행이 같은 위치에 있다는 보장은 없습니다.]
- correct: B
- learning.reason: 동일한 조인 키를 가진 행을 동일한 슬라이스에 배치하여 조인 시 재분산을 줄일 수 있습니다.
- learning.concept: 분산 키는 노드 간 재분배에 영향을 주고, 정렬 키는 데이터 건너뛰기와 처리 순서에 영향을 줍니다.
### pt
- title: Reduzindo a redistribuição em grandes junções
- prompt: No Redshift, dados de detalhes de vendas com dezenas de bilhões de linhas são frequentemente unidos a dados de eventos de clientes com centenas de milhões de linhas usando o ID do cliente. Os IDs dos clientes são distribuídos uniformemente, e não há capacidade suficiente para replicar uma das tabelas em todos os nós.
- choices: A=Usar o ID do cliente somente como chave de classificação nas duas tabelas [Ajustar a ordem de classificação não faz com que a disposição dos dados coincida entre os nós.] / B=Usar o ID do cliente como chave de distribuição nas duas tabelas [As linhas com a mesma chave de junção são colocadas no mesmo slice, reduzindo a redistribuição durante a junção.] / C=Usar a distribuição ALL na tabela maior [Isso contradiz o requisito de evitar a replicação em todos os nós.] / D=Usar a distribuição EVEN nas duas tabelas [Isso proporciona uma disposição uniforme, mas não garante que as linhas com a mesma chave estejam no mesmo local.]
- correct: B
- learning.reason: As linhas com a mesma chave de junção são colocadas no mesmo slice, reduzindo a redistribuição durante a junção.
- learning.concept: As chaves de distribuição afetam a redistribuição entre nós, enquanto as chaves de classificação afetam o salto de dados e a ordem de processamento.
### zh-CN
- title: 减少大型联接的数据重新分布
- prompt: 在 Redshift 中，数百亿行的销售明细数据经常按客户 ID 与数亿行的客户事件数据进行联接。客户 ID 分布均匀，并且没有足够容量将任一表复制到所有节点。
- choices: A=仅将客户 ID 设为两张表的排序键 [调整排序顺序不会使各节点上的数据放置方式一致。] / B=将客户 ID 设为两张表的分配键 [具有相同联接键的行会放置在同一切片上，从而减少联接期间的数据重新分布。] / C=对较大的表使用 ALL 分配 [这与避免将数据复制到所有节点的要求相冲突。] / D=对两张表使用 EVEN 分配 [这可以实现均匀放置，但不能保证相同键的行位于同一位置。]
- correct: B
- learning.reason: 具有相同联接键的行会放置在同一切片上，从而减少联接期间的数据重新分布。
- learning.concept: 分配键影响节点间的数据重新分布，而排序键影响数据跳过和处理顺序。
### zh-TW
- title: 減少大型聯結的重新分佈
- prompt: 在 Redshift 中，數十億列的銷售明細資料經常依客戶 ID 與數億列的客戶事件資料進行聯結。客戶 ID 分佈均勻，而且沒有足夠容量將任一資料表複製到所有節點。
- choices: A=只將客戶 ID 設為兩個資料表的排序索引鍵 [調整排序順序不會使各節點上的資料配置一致。] / B=將客戶 ID 設為兩個資料表的分佈索引鍵 [具有相同聯結索引鍵的資料列會配置在同一個切片，因而減少聯結期間的重新分佈。] / C=對較大的資料表使用 ALL 分佈 [這與避免複製到所有節點的要求相衝突。] / D=對兩個資料表使用 EVEN 分佈 [這可以提供均勻配置，但不能保證相同索引鍵的資料列位於同一處。]
- correct: B
- learning.reason: 具有相同聯結索引鍵的資料列會配置在同一個切片，因而減少聯結期間的重新分佈。
- learning.concept: 分佈索引鍵會影響節點間的重新分配，而排序索引鍵會影響資料略過與處理順序。

## dea-c01-practice-10@1 (correct B)

### ja
- title: 品質エラーの隔離
- prompt: 日次取込に顧客IDが欠落した行が混じる。正常行は予定どおり公開し、不良行は原因調査用に元データとバッチIDを残す。
- choices: A=公開後に件数だけを記録する [下流への混入を予防せず、問題の行を特定できない。] / B=公開前に必須項目を検査し、合格行と隔離出力へ分岐する [不良データの混入を防ぎ、正常データの配信と再調査が可能になる。] / C=バッチ全体を破棄する [正常行の公開と調査用の保存ができない。] / D=欠落したIDを一定値で補完してすべて公開する [無関係な行が同一顧客に集約され得る。]
- correct: B
- learning.reason: 不良データの混入を防ぎ、正常データの配信と再調査が可能になる。
- learning.concept: 隔離には元の識別子、適用したルール、取込バッチ情報を残し、再処理可能にする。
### en
- title: Quarantining Quality Errors
- prompt: Rows with missing customer IDs are mixed into the daily ingestion. Normal rows must be published as scheduled, while defective rows must retain the original data and batch ID for root-cause investigation.
- choices: A=Record only the row count after publication. [This does not prevent defective rows from reaching downstream systems and does not identify the problematic rows.] / B=Validate required fields before publication, then route passing rows and quarantined output separately. [This prevents defective data from being mixed in while enabling normal data delivery and subsequent investigation.] / C=Discard the entire batch. [This prevents normal rows from being published and does not preserve data for investigation.] / D=Fill in missing IDs with a fixed value and publish every row. [Unrelated rows could be grouped under the same customer.]
- correct: B
- learning.reason: This prevents defective data from being mixed in while enabling normal data delivery and subsequent investigation.
- learning.concept: For quarantine, retain the original identifiers, the rules applied, and ingestion batch information so the data can be reprocessed.
### de
- title: Qualitätsfehler isolieren
- prompt: Bei der täglichen Datenaufnahme sind Zeilen ohne Kunden-ID enthalten. Die korrekten Zeilen müssen planmäßig veröffentlicht werden, während die fehlerhaften Zeilen die Originaldaten und die Batch-ID zur Untersuchung der Grundursache behalten müssen.
- choices: A=Nach der Veröffentlichung nur die Anzahl der Zeilen protokollieren. [Dadurch wird nicht verhindert, dass fehlerhafte Zeilen in nachgelagerte Systeme gelangen, und die problematischen Zeilen können nicht identifiziert werden.] / B=Vor der Veröffentlichung die Pflichtfelder prüfen und anschließend bestandene Zeilen und die Quarantäneausgabe getrennt weiterleiten. [Dadurch wird verhindert, dass fehlerhafte Daten eingemischt werden, während die Bereitstellung normaler Daten und eine spätere Untersuchung möglich bleiben.] / C=Den gesamten Batch verwerfen. [Dadurch können korrekte Zeilen nicht veröffentlicht werden, und die Daten werden nicht für eine Untersuchung aufbewahrt.] / D=Fehlende IDs mit einem festen Wert ergänzen und alle Zeilen veröffentlichen. [Unabhängige Zeilen könnten unter demselben Kunden zusammengefasst werden.]
- correct: B
- learning.reason: Dadurch wird verhindert, dass fehlerhafte Daten eingemischt werden, während die Bereitstellung normaler Daten und eine spätere Untersuchung möglich bleiben.
- learning.concept: Bei der Quarantäne sollten die ursprünglichen Bezeichner, die angewendeten Regeln und die Informationen zum Aufnahme-Batch erhalten bleiben, damit eine erneute Verarbeitung möglich ist.
### es
- title: Aislar errores de calidad
- prompt: En la ingesta diaria se mezclan filas a las que les falta el ID de cliente. Las filas normales deben publicarse según lo previsto, mientras que las filas defectuosas deben conservar los datos originales y el ID del lote para investigar la causa raíz.
- choices: A=Registrar solo el número de filas después de la publicación. [Esto no impide que las filas defectuosas lleguen a los sistemas posteriores ni permite identificar las filas problemáticas.] / B=Validar los campos obligatorios antes de la publicación y dirigir por separado las filas aprobadas y la salida de aislamiento. [Esto evita que se mezclen datos defectuosos y permite entregar los datos normales y realizar una investigación posterior.] / C=Descartar todo el lote. [Esto impide publicar las filas normales y no conserva los datos para investigarlos.] / D=Completar los ID que faltan con un valor fijo y publicar todas las filas. [Filas no relacionadas podrían agruparse bajo el mismo cliente.]
- correct: B
- learning.reason: Esto evita que se mezclen datos defectuosos y permite entregar los datos normales y realizar una investigación posterior.
- learning.concept: Para el aislamiento, conserva los identificadores originales, las reglas aplicadas y la información del lote de ingesta a fin de permitir el reprocesamiento.
### fr
- title: Isoler les erreurs de qualité
- prompt: Des lignes dépourvues d’identifiant client sont mélangées à l’ingestion quotidienne. Les lignes normales doivent être publiées comme prévu, tandis que les lignes défectueuses doivent conserver les données d’origine et l’ID du lot pour rechercher la cause racine.
- choices: A=Enregistrer uniquement le nombre de lignes après la publication. [Cette solution n’empêche pas les lignes défectueuses d’atteindre les systèmes en aval et ne permet pas d’identifier les lignes problématiques.] / B=Vérifier les champs obligatoires avant la publication, puis acheminer séparément les lignes conformes et la sortie de mise en quarantaine. [Cette solution empêche le mélange des données défectueuses tout en permettant la diffusion des données normales et leur investigation ultérieure.] / C=Supprimer l’ensemble du lot. [Cette solution empêche la publication des lignes normales et ne conserve pas les données nécessaires à l’investigation.] / D=Compléter les ID manquants avec une valeur fixe et publier toutes les lignes. [Des lignes sans rapport entre elles pourraient être regroupées sous le même client.]
- correct: B
- learning.reason: Cette solution empêche le mélange des données défectueuses tout en permettant la diffusion des données normales et leur investigation ultérieure.
- learning.concept: Pour la mise en quarantaine, conservez les identifiants d’origine, les règles appliquées et les informations du lot d’ingestion afin de permettre le retraitement.
### it
- title: Isolare gli errori di qualità
- prompt: Durante l’ingestione giornaliera sono presenti righe prive dell’ID cliente. Le righe normali devono essere pubblicate secondo la pianificazione, mentre le righe difettose devono conservare i dati originali e l’ID del batch per analizzare la causa principale.
- choices: A=Registrare solo il numero di righe dopo la pubblicazione. [Questa soluzione non impedisce alle righe difettose di raggiungere i sistemi downstream e non consente di identificare le righe problematiche.] / B=Verificare i campi obbligatori prima della pubblicazione, quindi indirizzare separatamente le righe conformi e l’output di quarantena. [Questa soluzione impedisce la commistione dei dati difettosi e consente la distribuzione dei dati normali e l’analisi successiva.] / C=Eliminare l’intero batch. [Questa soluzione impedisce la pubblicazione delle righe normali e non conserva i dati per l’analisi.] / D=Completare gli ID mancanti con un valore fisso e pubblicare tutte le righe. [Righe non correlate potrebbero essere raggruppate sotto lo stesso cliente.]
- correct: B
- learning.reason: Questa soluzione impedisce la commistione dei dati difettosi e consente la distribuzione dei dati normali e l’analisi successiva.
- learning.concept: Per la quarantena, conserva gli identificatori originali, le regole applicate e le informazioni del batch di ingestione per consentire il rielaborazione.
### ko
- title: 품질 오류 격리
- prompt: 일일 수집 데이터에 고객 ID가 누락된 행이 섞여 있다. 정상 행은 예정대로 게시하고, 불량 행은 원본 데이터와 배치 ID를 보존하여 근본 원인을 조사해야 한다.
- choices: A=게시 후 행 수만 기록한다. [불량 행이 다운스트림 시스템으로 유입되는 것을 막지 못하며 문제가 있는 행을 식별할 수 없다.] / B=게시 전에 필수 필드를 검사한 다음, 통과한 행과 격리 출력으로 분기한다. [불량 데이터의 혼입을 방지하면서 정상 데이터의 전달과 후속 조사를 가능하게 한다.] / C=전체 배치를 폐기한다. [정상 행을 게시할 수 없고 조사에 사용할 데이터도 보존하지 못한다.] / D=누락된 ID를 일정한 값으로 채워 모든 행을 게시한다. [서로 관계없는 행이 동일한 고객으로 집계될 수 있다.]
- correct: B
- learning.reason: 불량 데이터의 혼입을 방지하면서 정상 데이터의 전달과 후속 조사를 가능하게 한다.
- learning.concept: 격리할 때 원래 식별자, 적용한 규칙, 수집 배치 정보를 보존하여 재처리할 수 있도록 한다.
### pt
- title: Isolamento de erros de qualidade
- prompt: Linhas sem o ID do cliente estão misturadas na ingestão diária. As linhas normais devem ser publicadas conforme o planejado, enquanto as linhas defeituosas devem manter os dados originais e o ID do lote para investigação da causa raiz.
- choices: A=Registrar apenas a quantidade de linhas após a publicação. [Isso não impede que linhas defeituosas cheguem aos sistemas downstream e não identifica as linhas problemáticas.] / B=Validar os campos obrigatórios antes da publicação e encaminhar separadamente as linhas aprovadas e a saída de quarentena. [Isso impede a mistura de dados defeituosos e permite a entrega dos dados normais e a investigação posterior.] / C=Descartar o lote inteiro. [Isso impede a publicação das linhas normais e não preserva os dados para investigação.] / D=Preencher os IDs ausentes com um valor fixo e publicar todas as linhas. [Linhas sem relação entre si podem ser agrupadas sob o mesmo cliente.]
- correct: B
- learning.reason: Isso impede a mistura de dados defeituosos e permite a entrega dos dados normais e a investigação posterior.
- learning.concept: Na quarentena, preserve os identificadores originais, as regras aplicadas e as informações do lote de ingestão para permitir o reprocessamento.
### zh-CN
- title: 隔离质量错误
- prompt: 每日数据摄取中混入了缺少客户 ID 的行。正常行必须按计划发布，而不良行必须保留原始数据和批次 ID，以便调查根本原因。
- choices: A=发布后只记录行数。 [这既不能防止不良行进入下游系统，也无法识别有问题的行。] / B=在发布前检查必填字段，然后将通过检查的行和隔离输出分别路由。 [这可以防止不良数据混入，同时支持正常数据交付和后续调查。] / C=丢弃整个批次。 [这会阻止正常行发布，也无法为调查保留数据。] / D=使用固定值补全缺失的 ID，然后发布所有行。 [彼此无关的行可能会被归集到同一个客户名下。]
- correct: B
- learning.reason: 这可以防止不良数据混入，同时支持正常数据交付和后续调查。
- learning.concept: 隔离数据时，应保留原始标识符、应用的规则和摄取批次信息，以便重新处理。
### zh-TW
- title: 隔離品質錯誤
- prompt: 每日資料擷取中混入了缺少客戶 ID 的資料列。正常資料列必須依排程發佈，而不良資料列必須保留原始資料和批次 ID，以便調查根本原因。
- choices: A=發佈後只記錄資料列數。 [這既無法防止不良資料列進入下游系統，也無法識別有問題的資料列。] / B=在發佈前檢查必要欄位，然後將通過檢查的資料列與隔離輸出分開路由。 [這可以防止不良資料混入，同時支援正常資料傳遞和後續調查。] / C=捨棄整個批次。 [這會阻止正常資料列發佈，也無法保留資料供調查。] / D=使用固定值補上遺漏的 ID，然後發佈所有資料列。 [彼此無關的資料列可能會被歸集到同一個客戶。]
- correct: B
- learning.reason: 這可以防止不良資料混入，同時支援正常資料傳遞和後續調查。
- learning.concept: 隔離資料時，應保留原始識別碼、套用的規則和擷取批次資訊，以便重新處理。
