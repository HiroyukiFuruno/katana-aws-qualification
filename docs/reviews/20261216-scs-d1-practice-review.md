# SCS-C03 追加10問正式gate草案（補強版 2026-12-16）

対象: scs-c03-d1-001, scs-c03-d1-002, scs-c03-d1-003, scs-c03-d1-004, scs-c03-d1-005, scs-c03-d1-006, scs-c03-d1-007, scs-c03-d1-008, scs-c03-practice-03, scs-c03-practice-06

- ja SHA-256: aca056dedc16c90cf0a2ebc3f17b3e0424b7229b5bffb6337fd1d243e7e8abd3
- en SHA-256: 9a042019f6afa14cdfca422c81bd0f4f1101c32755fa48a6077771e294abb7b5
- de SHA-256: 8b1f78df630ce420dc28c5c7a69afae0486a3b5b13596b7bd06f1a2adae56b36
- es SHA-256: 597a1505f1e1513f50a554ecd6eda605db77e1ef142687aeb771759bd8b7887d
- fr SHA-256: a8eb192961d0980c9c0afa8080c96be6c635add03c6694d2cfd1f7016270eebc
- it SHA-256: fae3fa3466f554ef6bdaa0d1674cff42f57eeb10a7591a2fff7cc03476a1fb30
- ko SHA-256: 34f110cb88b5e1b96db94db76c378bb55a0aab913642b3935e692bca06007c06
- pt SHA-256: e5953eae71f9d8ceac6a541778ff2d20e49f38c4f13701321192e7820ee93fc5
- zh-CN SHA-256: 3c7c89475cc8ab5c5d83e40f8998421f1ab1a6a25a13dd0b6d8ec87e1d7eca54
- zh-TW SHA-256: 2c9ef3f932f774c7a67a904679a4d5ec67a77489daf2db5e8975f4a792ae65ab

## scs-c03-d1-001

- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/filtering-data-events.html — AWS公式ドキュメント
- 誤答判断・具体的条件変更: A/C/Dは全件記録・管理イベント混同・完全一致でprefix限定不成立。prefixを全体へ変えると対象外GetObjectも記録。
- locale別実読境界:
- ja: question SHA c8e729aa2edf4fdc52a9d72e444f0b97dc4b3fa5ead5ce991d614ccf03b6df57; prompt=既存のCloudTrail組織証跡は管理イベントを記録中である。大量のデータを扱うS3バケットで、顧客情報用prefix内のGetObjectだけを追加記録し、ほかのオブジェクトアクセスは既; 正答choice=管理イベントの選択を維持し、S3オブジェクトのデータイベントに対象ARNのStartsWithとeventNameのGetObjectを指定する。; learning概念=CloudTrailデータイベントのリソース範囲とAPI名; learning理由=データイベントを追加し、プレフィックスと操作の両方で対象を絞れる。
- en: question SHA d8b805cfccabc2764ff1d55552e70e8829edf068bce23fe5f8e4082a9e35d1d9; prompt=An existing CloudTrail organization trail is recording management events. For a high-volume S3 ; 正答choice=Keep the management event selection and add S3 object data events scoped by the target ARN with StartsWit; learning概念=CloudTrail data event resource scope and API names; learning理由=You can add data events and scope them using both the prefix and the operation.
- de: question SHA 8681b68c4386abdf36a378a886912a6c3e0c5f3cfdc126c6c95b272aec732e57; prompt=Ein vorhandener CloudTrail-Organisations-Trail protokolliert Verwaltungsereignisse. Für einen S; 正答choice=Die Auswahl der Verwaltungsereignisse beibehalten und S3-Objektdatenereignisse hinzufügen, die mit Starts; learning概念=Ressourcenbereich und API-Namen von CloudTrail-Datenereignissen; learning理由=Datenereignisse lassen sich hinzufügen und sowohl nach Präfix als auch nach Vorgang eingrenzen.
- es: question SHA 533ab7838bfce2eacc5025f9e1967ddc0114817df012d54c142f3dbee5354fde; prompt=Un registro organizativo existente de CloudTrail registra eventos de administración. En un buck; 正答choice=Mantener la selección de eventos de administración y agregar eventos de datos de objetos de S3, limitados; learning概念=Alcance de recursos y nombres de API de los eventos de datos de CloudTrail; learning理由=Se pueden agregar eventos de datos y limitar el alcance tanto por prefijo como por operación.
- fr: question SHA 875366c267746f0395c2b1367cf1d67a5b26c14de21fd6828be03fc32942fa29; prompt=Une trace organisationnelle CloudTrail existante consigne les événements de gestion. Pour un co; 正答choice=Conserver la sélection des événements de gestion et ajouter des événements de données S3 sur les objets, ; learning概念=Périmètre des ressources et noms d’API des événements de données CloudTrail; learning理由=Il est possible d’ajouter des événements de données et de limiter le périmètre à la fois par préfixe et par op
- it: question SHA 6f37bf25b78656ec54025d8dbbe1ad1afaf4f51d6fe4c7f70e488771fd6fa1ff; prompt=Una traccia organizzativa CloudTrail esistente registra gli eventi di gestione. Per un bucket S; 正答choice=Mantenere la selezione degli eventi di gestione e aggiungere eventi dati per gli oggetti S3, limitandoli ; learning概念=Ambito delle risorse e nomi API degli eventi dati CloudTrail; learning理由=È possibile aggiungere eventi dati e restringerne l’ambito sia per prefisso sia per operazione.
- ko: question SHA bfb148960f7be82873c8d5256052d0dbf8838d3da07a7941cb3fd9136527c984; prompt=기존 CloudTrail 조직 추적은 관리 이벤트를 기록하고 있습니다. 데이터 양이 많은 S3 버킷에서 고객 정보 prefix 아래의 GetObject 작업만 추가로 기록; 正答choice=관리 이벤트 선택은 유지하고, 대상 ARN에 StartsWith를 적용하며 eventName을 GetObject로 지정한 S3 객체 데이터 이벤트를 추가합니다.; learning概念=CloudTrail 데이터 이벤트의 리소스 범위와 API 이름; learning理由=데이터 이벤트를 추가하고 prefix와 작업을 모두 기준으로 범위를 좁힐 수 있습니다.
- pt: question SHA 4f72c723a1a88ebfac528b357baa40d0a185396cdf9e6797575659fbc3027959; prompt=Uma trilha organizacional existente do CloudTrail está registrando eventos de gerenciamento. Em; 正答choice=Manter a seleção de eventos de gerenciamento e adicionar eventos de dados de objetos do S3, limitados pel; learning概念=Escopo de recursos e nomes de API dos eventos de dados do CloudTrail; learning理由=É possível adicionar eventos de dados e limitar o escopo tanto pelo prefixo quanto pela operação.
- zh-CN: question SHA 0928a8b823deb40653705a6350c23eb78d09772cc20c3ac5f6de91c022734343; prompt=现有 CloudTrail 组织跟踪正在记录管理事件。对于一个数据量很大的 S3 存储桶，需要额外记录客户信息前缀下的 GetObject 操作，同时不影响其他对象访问的现有日志量。应保留该; 正答choice=保留管理事件的选择设置，并添加 S3 对象数据事件，通过目标 ARN 的 StartsWith 和 eventName 的 GetObject 限定范围。; learning概念=CloudTrail 数据事件的资源范围和 API 名称; learning理由=可以添加数据事件，并同时按前缀和操作筛选范围。
- zh-TW: question SHA 42e61b5604f492eb2c7c9029b304bfedec597132c6c96f029c0f8c629f047c4f; prompt=現有的 CloudTrail 組織追蹤正在記錄管理事件。對於一個資料量很大的 S3 儲存貯體，需要額外記錄客戶資訊前綴下的 GetObject 操作，同時不影響其他物件存取的既有記錄量。應保; 正答choice=保留管理事件的選取設定，並新增 S3 物件資料事件，透過目標 ARN 的 StartsWith 和 eventName 的 GetObject 限定範圍。; learning概念=CloudTrail 資料事件的資源範圍和 API 名稱; learning理由=可以新增資料事件，並同時依前綴和操作限定範圍。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|B|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B|確認済み|PASS|

## scs-c03-d1-002

- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-intro.html — AWS公式ドキュメント
- 誤答判断・具体的条件変更: B/C/DはInsights・Inventory・件数でdigest検証を代替しない。検証を実行しない条件では改変検出不可。
- locale別実読境界:
- ja: question SHA 8e3a45117f41dfc2283ec86512a2782006ae5016bc95964023aad71ac324ffb2; prompt=CloudTrail証跡でログファイル整合性検証を有効にしており、ダイジェストがS3へ届いている。監査では対象期間のログがダイジェストと一致するか検証した結果を日次で保存し、ファイル削除や改; 正答choice=対象期間に対するCloudTrailのログ検証を定期実行し、検証結果を別の監査先へ記録する。; learning概念=ダイジェストの生成とログの検証を区別する; learning理由=ダイジェストを生成する設定だけでは検証は実行されない。検証処理で署名、連鎖、ログファイルを照合できる。
- en: question SHA a35a8872d2258534546edaaa8d179ee1f31048a1deef9945a517aaf553071e95; prompt=Log file integrity validation is enabled for a CloudTrail trail, and digest files are reaching ; 正答choice=Regularly run CloudTrail log validation for the specified period and record the results in a separate aud; learning概念=Distinguish digest generation from log validation.; learning理由=Enabling digest generation does not run validation. The validation process can compare signatures, the digest
- de: question SHA cd29f13f0a0d789e362319f7757c0b381ff4a71449c2d0fa4b570588f76adb4d; prompt=Für einen CloudTrail-Trail ist die Integritätsprüfung der Protokolldateien aktiviert, und Diges; 正答choice=Die CloudTrail-Protokollvalidierung für den angegebenen Zeitraum regelmäßig ausführen und die Ergebnisse ; learning概念=Digest-Erstellung und Protokollvalidierung unterscheiden.; learning理由=Die Aktivierung der Digest-Erstellung führt die Validierung nicht aus. Bei der Validierung können Signaturen,
- es: question SHA b4d109d12b931f7a1ffa5a65ea9d1df7126b01cf28fb042b7bc5449fd554989d; prompt=La validación de integridad de archivos de registro está habilitada para un registro de CloudTr; 正答choice=Ejecutar periódicamente la validación de registros de CloudTrail para el período especificado y guardar l; learning概念=Distinguir la generación de archivos de resumen de la validación de registros.; learning理由=Habilitar la generación de archivos de resumen no ejecuta la validación. El proceso de validación puede compar
- fr: question SHA 509a3bf4407967a44c750e5ef4252f269b4d813e0e10b51f4ec8355b7f47cada; prompt=La validation de l’intégrité des fichiers journaux est activée pour une trace CloudTrail, et le; 正答choice=Exécuter régulièrement la validation des journaux CloudTrail pour la période spécifiée et enregistrer les; learning概念=Distinguer la génération des fichiers digest de la validation des journaux.; learning理由=Activer la génération des fichiers digest ne lance pas la validation. Le processus de validation peut comparer
- it: question SHA a46f69b7d478cf7aed2ba5bd9cd1f3cbfe8521353e3f0f4496904b5666a049e0; prompt=La convalida dell’integrità dei file di log è attivata per una traccia CloudTrail e i file dige; 正答choice=Eseguire regolarmente la convalida dei log CloudTrail per il periodo specificato e registrare i risultati; learning概念=Distinguere la generazione dei digest dalla convalida dei log.; learning理由=Attivare la generazione dei file digest non esegue la convalida. Il processo di convalida può confrontare firm
- ko: question SHA a6f761b8db643086f2e154982759cc38b46407d6d8f1cc78ea42aff57905486f; prompt=CloudTrail 추적에서 로그 파일 무결성 검증을 활성화했고 다이제스트가 S3에 도착하고 있습니다. 감사 담당자는 지정한 기간의 로그가 다이제스트와 일치하는지 검증한 ; 正答choice=지정한 기간에 대해 CloudTrail 로그 검증을 정기적으로 실행하고 결과를 별도의 감사 대상에 기록합니다.; learning概念=다이제스트 생성과 로그 검증 구분하기; learning理由=다이제스트 생성 설정만으로 검증이 실행되지는 않습니다. 검증 절차에서 서명, 체인 및 로그 파일을 대조할 수 있습니다.
- pt: question SHA 31a04961f3d2e0772db2a5d19196f4192ac1987eaa8db4131fe1c22844571ed9; prompt=A validação da integridade dos arquivos de log está habilitada na trilha do CloudTrail, e os ar; 正答choice=Executar regularmente a validação dos logs do CloudTrail para o período especificado e registrar os resul; learning概念=Distinguir a geração de arquivos de resumo da validação de logs.; learning理由=Habilitar a geração de arquivos de resumo não executa a validação. O processo de validação pode comparar assin
- zh-CN: question SHA 080d2bb7109f859e5a6f9458db778436a0a649b123859145c3c6923a735f295c; prompt=已为 CloudTrail 跟踪启用日志文件完整性验证，摘要文件也已送达 S3。审计人员希望每天保存指定期间日志与摘要是否匹配的验证结果，并检测文件删除或篡改。应在运维中增加什么？; 正答choice=定期运行针对指定期间的 CloudTrail 日志验证，并将结果记录到单独的审计目标中。; learning概念=区分摘要生成与日志验证。; learning理由=启用摘要生成并不会自动运行验证。验证过程可以比对签名、摘要链和日志文件。
- zh-TW: question SHA 635bedc61d0383fc72ffc1e486a359d474fa8096036fae5f2a5b6f72c004a02d; prompt=已為 CloudTrail 追蹤啟用日誌檔案完整性驗證，摘要檔案也已送達 S3。稽核人員希望每天儲存指定期間日誌與摘要是否相符的驗證結果，並偵測檔案刪除或竄改。應在作業中新增什麼？; 正答choice=定期執行針對指定期間的 CloudTrail 日誌驗證，並將結果記錄到個別的稽核目的地。; learning概念=區分摘要產生與日誌驗證。; learning理由=啟用摘要產生並不會自動執行驗證。驗證程序可以比對簽章、摘要鏈和日誌檔案。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|A|確認済み|PASS|
|en|確認済み|確認済み|確認済み|A|確認済み|PASS|
|de|確認済み|確認済み|確認済み|A|確認済み|PASS|
|es|確認済み|確認済み|確認済み|A|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|A|確認済み|PASS|
|it|確認済み|確認済み|確認済み|A|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|A|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|A|確認済み|PASS|

## scs-c03-d1-003

- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/securityhub/latest/userguide/security-hub-region-aggregation.html — AWS公式ドキュメント
- 誤答判断・具体的条件変更: A/B/Dはリンク前未更新findingの再配信を保証しない。リンク後にfindingが更新される条件なら中央集約される。
- locale別実読境界:
- ja: question SHA 73a05a0adde942251c0afd1004e8991b1adbef7fea1558b9371045c27e33fc95; prompt=Security Hub CSPMを既に有効にしたリージョンを、今日から中央のホームリージョンにリンクした。あるアクティブな検出結果はリンク前に作られて以来更新されておらず、発生元にはあるが; 正答choice=発生元リージョンで既存結果を確認する。リンク前からあり変更されていない結果は、更新されてから中央にも集約される。; learning概念=リンク設定時点の既存結果と更新後の集約; learning理由=結果が新規または更新されたときの集約と、リンクを作った直後の全履歴の取得は異なる。
- en: question SHA 9da3b4b4d202efaf7207dec8948d7f39d5887aeb7b51d7ca876d20edced54cd1; prompt=A Region where Security Hub CSPM was already enabled was linked to the central home Region toda; 正答choice=Check the existing finding in the source Region. Findings that existed before the link and have not chang; learning概念=Existing findings at the time a link is configured and aggregation after an update; learning理由=Aggregating a finding when it is new or updated differs from retrieving the entire history immediately after c
- de: question SHA d9b728b232ec5ea4154f93e3c52b14fa622d892eed9588a839de2febc627b165; prompt=Heute wurde eine Region, in der Security Hub CSPM bereits aktiviert war, mit der zentralen Heim; 正答choice=Prüfen Sie den vorhandenen Finding in der Quellregion. Findings, die bereits vor der Verknüpfung existier; learning概念=Vorhandene Findings zum Zeitpunkt der Verknüpfung und Aggregation nach einer Aktualisierung; learning理由=Die Aggregation eines neuen oder aktualisierten Findings unterscheidet sich davon, unmittelbar nach dem Erstel
- es: question SHA 632ac326affc2f068b85d813bc60cd32adbd757185b2805153a2761d571477c8; prompt=Hoy se vinculó a la región principal central una región en la que Security Hub CSPM ya estaba h; 正答choice=Compruebe el hallazgo existente en la región de origen. Los hallazgos que ya existían antes de la vincula; learning概念=Hallazgos existentes al configurar una vinculación y agregación tras una actualización; learning理由=Agregar un hallazgo cuando es nuevo o se actualiza es distinto de recuperar todo el historial inmediatamente d
- fr: question SHA 67783de10ca9bb252ef3a441dee2467aab8639522a2e9c1f869a4dd18b578d3b; prompt=Aujourd’hui, une région où Security Hub CSPM était déjà activé a été liée à la région principal; 正答choice=Vérifiez la découverte existante dans la région source. Les découvertes qui existaient avant la liaison e; learning概念=Découvertes existantes au moment de configurer la liaison et agrégation après une mise à jour; learning理由=L’agrégation d’une découverte lorsqu’elle est nouvelle ou mise à jour diffère de la récupération immédiate de
- it: question SHA 8530af78628f9bb0ba414a1197afe77066f97c470d192a1b97e0e1fd81d94a74; prompt=Oggi è stata collegata alla regione home centrale una regione in cui Security Hub CSPM era già ; 正答choice=Verifica il finding esistente nella regione di origine. I finding già presenti prima del collegamento e r; learning概念=Finding esistenti al momento della configurazione del collegamento e aggregazione dopo un aggiornamento; learning理由=L'aggregazione di un finding quando è nuovo o viene aggiornato è diversa dal recupero immediato di tutta la cr
- ko: question SHA 6b40cae3915d68c12f6d281da10560aca81a7de9b1db3f503a462361ae334c3e; prompt=Security Hub CSPM이 이미 활성화된 리전을 오늘 중앙 홈 리전에 연결했습니다. 활성 조사 결과 하나는 연결 전에 생성된 뒤 업데이트되지 않았으며, 소스 리전에; 正答choice=소스 리전에서 기존 조사 결과를 확인합니다. 연결 전에 존재했고 변경되지 않은 조사 결과는 업데이트된 후 중앙에 집계됩니다.; learning概念=연결 설정 시점의 기존 조사 결과와 업데이트 후 집계; learning理由=조사 결과가 새로 생성되거나 업데이트될 때 집계되는 것과 연결 직후 전체 이력을 가져오는 것은 다릅니다.
- pt: question SHA fe9f090a2d542dc681e5a4f7d754cb840a3b087d02acaf6aa0e76df4d313c690; prompt=Uma região na qual o Security Hub CSPM já estava habilitado foi vinculada à região inicial cent; 正答choice=Verifique a descoberta existente na região de origem. As descobertas que já existiam antes do vínculo e n; learning概念=Descobertas existentes no momento da configuração do vínculo e agregação após uma atualização; learning理由=Agregar uma descoberta quando ela é nova ou atualizada é diferente de recuperar todo o histórico imediatamente
- zh-CN: question SHA 5e7c0874f43c109ac0439be459042ba024e6660167ca0aae18baed4432fc8112; prompt=今天，将已启用 Security Hub CSPM 的一个区域关联到了中央主区域。某条活跃调查发现是在关联前创建的，此后从未更新；它出现在来源区域，却没有出现在主区域，而新调查发现均已送达。; 正答choice=在来源区域查看这条现有调查发现。关联前已存在且未发生变化的调查发现，会在更新后汇总到中央区域。; learning概念=建立关联时的现有调查发现，以及更新后的汇总; learning理由=调查发现新建或更新时进行汇总，与创建关联后立即获取全部历史记录是两回事。
- zh-TW: question SHA 0d6ea8a0267f66be8c1b0515f3cf85a50d93d2659a66f9f1c46c2276720b5123; prompt=今天，將已啟用 Security Hub CSPM 的某個區域連結至中央主區域。一項作用中的調查結果是在連結前建立的，此後未曾更新；它出現在來源區域，卻未出現在主區域，而新的調查結果都已送達; 正答choice=在來源區域確認既有調查結果。連結前已存在且未變更的調查結果，會在更新後彙整至中央。; learning概念=設定連結當下的既有調查結果與更新後的彙整; learning理由=調查結果新增或更新時進行彙整，與建立連結後立即取得全部歷史記錄是兩回事。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|C|確認済み|PASS|
|en|確認済み|確認済み|確認済み|C|確認済み|PASS|
|de|確認済み|確認済み|確認済み|C|確認済み|PASS|
|es|確認済み|確認済み|確認済み|C|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|C|確認済み|PASS|
|it|確認済み|確認済み|確認済み|C|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|C|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|C|確認済み|PASS|

## scs-c03-d1-004

- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/guardduty/latest/ug/findings_suppression-rule.html — AWS公式ドキュメント
- 誤答判断・具体的条件変更: AはGuardDuty archive、Bは停止、DはSecurity Hub workflow。active維持＋起票除外はEventBridge側で行う。
- locale別実読境界:
- ja: question SHA 1025a0ebe913e329f04f171f3e67caf6482ca04117369d7143930be254db6ba5; prompt=GuardDutyの検出結果をEventBridge経由でチケット化している。限定された検証用の保守活動で起票だけを減らしたい。検出結果はGuardDutyでアクティブなまま維持し、脅威相関; 正答choice=チケット連携のイベントパターンや処理で、承認済みの保守活動に一致する起票だけを除外する。; learning概念=GuardDutyの抑制ルールと通知側のフィルタリングの影響; learning理由=GuardDutyの結果をアーカイブしないため、相関に使える状態を保ちながらチケットだけを減らせる。
- en: question SHA 7b8d5b2a3f1dbff1d2fdbf4177973e871d4c9ac3f28b6f3e0664b100d5842658; prompt=GuardDuty findings are turned into tickets through EventBridge. You want to reduce ticket creat; 正答choice=Filter out only tickets matching approved maintenance activities in the ticket integration's event patter; learning概念=How GuardDuty suppression rules and notification-side filtering affect findings; learning理由=Because the GuardDuty findings are not archived, they remain available for correlation while only the number o
- de: question SHA df1f5aa6048511b97e4051f92986e606ce4310bb963069df5af77c05ceb81af8; prompt=GuardDuty-Findings werden über EventBridge in Tickets umgewandelt. Sie möchten die Ticketerstel; 正答choice=Schließen Sie nur Tickets für genehmigte Wartungsaktivitäten im Ereignismuster oder in der Verarbeitungsl; learning概念=Auswirkungen von GuardDuty-Unterdrückungsregeln und Filterung auf der Benachrichtigungsseite; learning理由=Da die GuardDuty-Findings nicht archiviert werden, bleiben sie für die Korrelation verfügbar, während nur die
- es: question SHA 6b5743905589f95405b7f314cb3c6ab62dd274f5b3d94165b5312a01751b9663; prompt=Los hallazgos de GuardDuty se convierten en tickets mediante EventBridge. Se quiere reducir la ; 正答choice=Excluya únicamente los tickets que coincidan con actividades de mantenimiento aprobadas en el patrón de e; learning概念=Efectos de las reglas de supresión de GuardDuty y del filtrado en el lado de las notificaciones; learning理由=Como los hallazgos de GuardDuty no se archivan, siguen disponibles para la correlación y solo se reduce el núm
- fr: question SHA d753e327c41b7035cebe25c2c7e24a8f7f5ce423827c75d6094ecefef10f30ba; prompt=Les découvertes GuardDuty sont converties en tickets via EventBridge. Vous souhaitez réduire la; 正答choice=Excluez uniquement les tickets correspondant aux activités de maintenance approuvées dans le modèle d’évé; learning概念=Effets des règles de suppression GuardDuty et du filtrage côté notifications; learning理由=Comme les découvertes GuardDuty ne sont pas archivées, elles restent disponibles pour la corrélation tandis qu
- it: question SHA bb68b467290e3a2ccec003bbc140b2af61edf9f21ea59e2199ac90f7bd9dec2b; prompt=I finding di GuardDuty vengono trasformati in ticket tramite EventBridge. Si vuole ridurre la c; 正答choice=Escludi solo i ticket corrispondenti alle attività di manutenzione approvate nel pattern di eventi o nell; learning概念=Effetti delle regole di soppressione di GuardDuty e del filtraggio sul lato delle notifiche; learning理由=Poiché i finding di GuardDuty non vengono archiviati, restano disponibili per la correlazione e si riduce solo
- ko: question SHA 3f2bf4a19e5f4bb42e8543a7bd8bf4411b268d8d8a971e89cd204d5afa2de26e; prompt=EventBridge를 통해 GuardDuty 조사 결과를 티켓으로 만듭니다. 제한된 범위의 테스트 유지 관리 활동에 대해서만 티켓 생성을 줄이려 합니다. 조사 결과는 G; 正答choice=티켓 통합의 이벤트 패턴이나 처리 로직에서 승인된 유지 관리 활동과 일치하는 티켓만 제외합니다.; learning概念=GuardDuty 억제 규칙과 알림 측 필터링이 조사 결과에 미치는 영향; learning理由=GuardDuty 조사 결과를 보관 처리하지 않으므로 상관관계에 사용할 수 있는 상태를 유지하면서 티켓만 줄일 수 있습니다.
- pt: question SHA 804c6f18388e69c6e40ab290b18a901d84082e3e2222383e6242b936b0faceac; prompt=As descobertas do GuardDuty são transformadas em tíquetes por meio do EventBridge. Você quer re; 正答choice=Exclua apenas os tíquetes correspondentes às atividades de manutenção aprovadas no padrão de eventos ou n; learning概念=Efeitos das regras de supressão do GuardDuty e da filtragem no fluxo de notificações; learning理由=Como as descobertas do GuardDuty não são arquivadas, continuam disponíveis para correlação, enquanto apenas a
- zh-CN: question SHA 5054e601897930be75b1a4b3ef39a222525c02775f79fefc0b7583a0d5118a2a; prompt=通过 EventBridge 将 GuardDuty 调查发现转成工单。对于范围有限的测试维护活动，只希望减少工单创建。调查发现应继续在 GuardDuty 中保持活跃，并保留给威胁关联以及; 正答choice=在工单集成的事件模式或处理逻辑中，只过滤掉与已批准维护活动匹配的工单。; learning概念=GuardDuty 抑制规则与通知端筛选对调查发现的影响; learning理由=由于不归档 GuardDuty 调查发现，它们仍可用于关联，同时只减少工单数量。
- zh-TW: question SHA 8cc12710110b13c06ff26412e3f1ea745d1c7f49099f5b49f23c9f0161ae2099; prompt=透過 EventBridge 將 GuardDuty 調查結果轉成工單。只想減少範圍有限的測試維護活動所產生的工單。調查結果必須在 GuardDuty 中維持作用中，並保留給威脅關聯及安全團; 正答choice=在工單整合的事件模式或處理邏輯中，只排除符合已核准維護活動的工單。; learning概念=GuardDuty 抑制規則與通知端篩選對調查結果的影響; learning理由=由於不會封存 GuardDuty 調查結果，它們仍可供關聯使用，同時只減少工單數量。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|C|確認済み|PASS|
|en|確認済み|確認済み|確認済み|C|確認済み|PASS|
|de|確認済み|確認済み|確認済み|C|確認済み|PASS|
|es|確認済み|確認済み|確認済み|C|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|C|確認済み|PASS|
|it|確認済み|確認済み|確認済み|C|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|C|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|C|確認済み|PASS|

## scs-c03-d1-005

- revision: 1 / 正答: B,C
- AWS根拠: https://docs.aws.amazon.com/macie/latest/user/discovery-jobs-scope.html — AWS公式ドキュメント
- 誤答判断・具体的条件変更: A/D/Eは本文検索不能・Malware Protection・allow listの用途誤り。regex/keywordまたはprefix条件を外すと対象が変わる。
- locale別実読境界:
- ja: question SHA 3b0deb420910e967a1b4599e1ce86588db98c500ff0d7d16f7043320e7e20ac3; prompt=担当者はS3データの分類を行う。公開前の契約書を格納する指定バケットのcontracts/配下で、自社番号の書式と周辺キーワードに合うデータが入っていないか一度検査する。他プレフィックスは検; 正答choice=Macieのカスタムデータ識別子を作成して番号のパターンと周辺キーワードを指定する。; learning概念=Macieの検出識別子とジョブ対象の絞り込み; learning理由=組織独自の入力書式や文脈を識別子で表現できる。 選んだ範囲のオブジェクトに対して指定した識別子による検査を実行できる。
- en: question SHA 3894bd0f77016f20e710625be91dca1ad600e4b3d2c4ab2645d65a028f31b3f8; prompt=A team classifies data in S3. It needs to run a one-time inspection of the contracts/ prefix in; 正答choice=Create a Macie custom data identifier for the number pattern and surrounding keywords.; learning概念=Macie detection identifiers and job scope filtering; learning理由=A custom identifier can represent an organization-specific input format and context. The job runs the specifie
- de: question SHA 7ad51498f8a057a3fe2ecb7bb1f1fa1788ca282cd0f983a90ff16337df2836c2; prompt=Ein Team klassifiziert Daten in S3. Es muss einmalig das Präfix contracts/ in einem angegebenen; 正答choice=Erstellen Sie in Macie einen benutzerdefinierten Datenbezeichner für das Nummernmuster und die umgebenden; learning概念=Macie-Erkennungsbezeichner und Filterung des Auftragsbereichs; learning理由=Ein benutzerdefinierter Bezeichner kann ein organisationsspezifisches Eingabeformat und den Kontext abbilden.
- es: question SHA 7ef887a2a7defd3303aba08ce06140768976c342e2287d968f5bfb3cb8be7916; prompt=Un equipo clasifica datos en S3. Necesita realizar una inspección puntual del prefijo contracts; 正答choice=Cree un identificador de datos personalizado de Macie para especificar el patrón numérico y las palabras ; learning概念=Identificadores de detección de Macie y filtrado del ámbito del trabajo; learning理由=Un identificador personalizado puede representar el formato de entrada y el contexto propios de la organizació
- fr: question SHA 3892d0afe7b7e182bb778bca99e74c59890b0466de9984fe3f128dd60a1a1292; prompt=Une équipe classe des données dans S3. Elle doit effectuer une inspection ponctuelle du préfixe; 正答choice=Créer un identifiant de données personnalisé Macie pour définir le modèle de numéro et les mots-clés envi; learning概念=Identifiants de détection Macie et filtrage du périmètre des tâches; learning理由=Un identifiant personnalisé peut représenter un format de saisie et un contexte propres à l’organisation. La t
- it: question SHA 85c57896a547d0431ca2cd6a6f1d6e322a2c49de11da90747b4de6c780affc4e; prompt=Un team classifica i dati in S3. Deve eseguire una sola ispezione del prefisso contracts/ in un; 正答choice=Creare un identificatore di dati personalizzato Macie per specificare il pattern numerico e le parole chi; learning概念=Identificatori di rilevamento Macie e filtraggio dell'ambito del processo; learning理由=Un identificatore personalizzato può rappresentare il formato di input e il contesto specifici dell'organizzaz
- ko: question SHA 5c4210b4c6e906c215dddd425505cbdf6aa94a46dbd97a8c6ace21380de2ae5f; prompt=한 팀이 S3 데이터를 분류합니다. 공개 전 계약서를 저장하는 지정 버킷의 contracts/ 접두사에서 회사 번호 형식과 주변 키워드에 맞는 데이터가 있는지 한 번 검사; 正答choice=번호 패턴과 주변 키워드를 지정하는 Macie 사용자 지정 데이터 식별자를 만듭니다.; learning概念=Macie 탐지 식별자와 검색 작업 범위 필터링; learning理由=사용자 지정 식별자로 조직 고유의 입력 형식과 맥락을 표현할 수 있습니다. 검색 작업은 선택한 범위의 객체에 지정된 식별자를 적용합니다.
- pt: question SHA 3179c97377233aa52dd06b23aadf7d981a8e45c33ee8b4e21ad8d51a2ef408db; prompt=Uma equipe classifica dados no S3. Ela precisa fazer uma única inspeção do prefixo contracts/ e; 正答choice=Crie um identificador de dados personalizado do Macie para especificar o padrão numérico e as palavras-ch; learning概念=Identificadores de detecção do Macie e filtragem do escopo do trabalho; learning理由=Um identificador personalizado pode representar o formato de entrada e o contexto específicos da organização.
- zh-CN: question SHA 27742233401da5a17eb0864d2d3e230c2f5d165c6328b52d84cddb7582f5b8f9; prompt=某团队负责对 S3 数据进行分类。团队需要对指定存储桶中的 contracts/ 前缀执行一次检查。该存储桶保存尚未发布的合同，检查目的是查找是否存在符合公司编号格式及周边关键词的数据。其他; 正答choice=创建一个 Macie 自定义数据标识符，用于指定编号模式及周边关键词。; learning概念=Macie 检测标识符与发现作业范围筛选; learning理由=自定义标识符可以描述组织专用的输入格式和上下文；发现作业则会在选定范围内的对象上运行指定标识符。
- zh-TW: question SHA ea12550197280cf1e658bb350c8bba95b7042aba736a4cd5ce6be9cd18162a4c; prompt=某團隊負責分類 S3 資料。團隊需要針對指定儲存貯體中存放尚未發布合約的 contracts/ 前綴執行一次檢查，找出是否有符合公司編號格式及周邊關鍵字的資料。其他前綴不在檢查範圍內。應組合; 正答choice=建立 Macie 自訂資料識別碼，以指定編號模式及周邊關鍵字。; learning概念=Macie 偵測識別碼與探索任務範圍篩選; learning理由=自訂識別碼可表達組織專用的輸入格式和上下文；探索任務則會針對所選範圍內的物件執行指定識別碼的檢查。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|B,C|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B,C|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B,C|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B,C|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B,C|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B,C|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B,C|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B,C|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B,C|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B,C|確認済み|PASS|

## scs-c03-d1-006

- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/mask-sensitive-log-data.html — AWS公式ドキュメント
- 誤答判断・具体的条件変更: A/B/Dは元ログ表示制御・クエリ・KMS暗号化でmask要件不成立。Unmask権限を通常運用者へ広げると要件違反。
- locale別実読境界:
- ja: question SHA 93baf273d4d87deaabc467d32a5f867c0f3788f26f835f712ea3fec387e6da2c; prompt=CloudWatch Logsへ取り込む新規イベントに、調査時だけ使う個人情報が混ざる。通常の運用者にはマスクし、権限を与えた事故対応者だけが明示したときに原文を参照できるようにする。ログ送; 正答choice=ロググループに監査とマスクのデータ保護ポリシーを付け、logs:Unmaskは対応者のロールだけに付与する。; learning概念=CloudWatch Logsの取り込み時検出とUnmask権限; learning理由=通常の取得時に適用するマスクを有効にし、指定権限を持つ人だけが明示的に解除できる。
- en: question SHA 0f9192bbfd5a2bd0dc4700f28daa397617118a8d0f0f137cd513f2fb64eca61a; prompt=New events ingested into CloudWatch Logs may contain personal information used only during inve; 正答choice=Attach an audit and masking data protection policy to the log group, and grant logs:Unmask only to the re; learning概念=CloudWatch Logs ingestion-time detection and the Unmask permission; learning理由=This enables masking during normal retrieval and allows only users with the specified permission to explicitly
- de: question SHA 85d63d29105afdf77ea0c98e52e056eb7adb2584960c6e6dcbe55e334433e4ba; prompt=Neue in CloudWatch Logs aufgenommene Ereignisse können personenbezogene Informationen enthalten; 正答choice=Verknüpfen Sie mit der Protokollgruppe eine Datenschutzrichtlinie für Audit und Maskierung und erteilen S; learning概念=Erkennung bei der Aufnahme in CloudWatch Logs und die Berechtigung Unmask; learning理由=Dadurch wird die Maskierung beim normalen Abruf aktiviert; nur Benutzer mit der angegebenen Berechtigung könne
- es: question SHA 3a49dcbdcfa63359f29b1bf16e47748de7432fa406860ae1f6d88389fe644791; prompt=Los eventos nuevos ingeridos en CloudWatch Logs pueden contener información personal que solo s; 正答choice=Asocie al grupo de registros una política de protección de datos para auditoría y enmascaramiento, y conc; learning概念=Detección durante la ingesta en CloudWatch Logs y permiso Unmask; learning理由=Esto habilita el enmascaramiento durante la recuperación normal y solo permite que los usuarios con el permiso
- fr: question SHA 20fe4c5eacb35437dde0b5496cdfab159a7366fbaab9558196d50590ff511126; prompt=Les nouveaux événements ingérés dans CloudWatch Logs peuvent contenir des informations personne; 正答choice=Associez au groupe de journaux une politique de protection des données pour l’audit et le masquage, puis ; learning概念=Détection à l’ingestion dans CloudWatch Logs et autorisation Unmask; learning理由=Cela active le masquage lors de la récupération habituelle et permet uniquement aux utilisateurs disposant de
- it: question SHA 81ac9b3540c9a1c116788caecd4ba9c813a292fe700b817bcb5fc6f89003d86b; prompt=I nuovi eventi acquisiti in CloudWatch Logs possono contenere informazioni personali utilizzate; 正答choice=Associa al gruppo di log una policy di protezione dei dati per audit e mascheramento e concedi logs:Unmas; learning概念=Rilevamento al momento dell'acquisizione in CloudWatch Logs e autorizzazione Unmask; learning理由=In questo modo si abilita il mascheramento durante il normale recupero e solo gli utenti con l'autorizzazione
- ko: question SHA 48e304fdbc6622ef949eb3409b5556feaf1d6bae4572b8256ad532e06b13d4d2; prompt=CloudWatch Logs에 수집되는 새 이벤트에는 조사 시에만 사용하는 개인 정보가 들어 있을 수 있습니다. 일반 운영자에게는 마스킹하고, 권한이 부여된 사고 대응자만; 正答choice=로그 그룹에 감사 및 마스킹 데이터 보호 정책을 연결하고 logs:Unmask는 대응 담당자 역할에만 부여합니다.; learning概念=CloudWatch Logs의 수집 시점 탐지와 Unmask 권한; learning理由=일반 조회 시 마스킹을 적용하고 지정 권한이 있는 사용자만 명시적으로 마스킹을 해제할 수 있습니다.
- pt: question SHA 4c7bc2b45c5f6d547651916298caf526aac6284400e067f535d3881e8d67682a; prompt=Novos eventos ingeridos no CloudWatch Logs podem conter informações pessoais usadas somente dur; 正答choice=Anexe uma política de proteção de dados para auditoria e mascaramento ao grupo de logs e conceda logs:Unm; learning概念=Detecção no momento da ingestão do CloudWatch Logs e permissão Unmask; learning理由=Isso habilita a máscara durante a recuperação normal e permite que apenas usuários com a permissão especificad
- zh-CN: question SHA 08976e1472d142a93ca11f670f991b57eec9fd57f31c6aa62281bca6e87ed824; prompt=摄取到 CloudWatch Logs 的新事件中可能包含仅在调查时使用的个人信息。应对日常运维人员屏蔽这些信息，并仅允许获授权的事故响应人员在明确请求时查看原文。无法更改日志来源。应采用哪; 正答choice=为日志组附加审计和屏蔽数据保护策略，并仅向响应人员的角色授予 logs:Unmask。; learning概念=CloudWatch Logs 的摄取时检测与 Unmask 权限; learning理由=这会在正常检索时启用屏蔽，并且只有具备指定权限的用户才能明确解除屏蔽。
- zh-TW: question SHA 208819ded09077e4d0d7595beebb6d5645d6e31a90712dbc0d8835c7241d071d; prompt=擷取至 CloudWatch Logs 的新事件可能包含僅供調查時使用的個人資訊。一般作業人員應看不到這些資訊；只有獲授權的事件應變人員在明確要求時，才能檢視原始文字。無法變更記錄檔來源。應; 正答choice=為記錄群組附加稽核與遮罩資料保護政策，並只將 logs:Unmask 授予應變人員的角色。; learning概念=CloudWatch Logs 擷取時的偵測與 Unmask 權限; learning理由=這會啟用一般擷取時的遮罩，並只允許擁有指定權限的使用者明確解除遮罩。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|C|確認済み|PASS|
|en|確認済み|確認済み|確認済み|C|確認済み|PASS|
|de|確認済み|確認済み|確認済み|C|確認済み|PASS|
|es|確認済み|確認済み|確認済み|C|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|C|確認済み|PASS|
|it|確認済み|確認済み|確認済み|C|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|C|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|C|確認済み|PASS|

## scs-c03-d1-007

- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html — AWS公式ドキュメント
- 誤答判断・具体的条件変更: A/B/Dはbytes・log-status・actionだけでSG/NACLを断定できない。対象ENI/方向/両ルール照合を外すと原因未確定。
- locale別実読境界:
- ja: question SHA 786f71881fa7f7f23765d891b4c9ea24ddb77710f92196d6cb90d33cd5ce5846; prompt=構成変更のあと、VPC Flow Logsにテスト環境のENIでREJECTが記録された。直近でセキュリティグループとネットワークACLを両方変更した。REJECTだけからどちらが拒否したか; 正答choice=対象フロー、ENI、方向を特定し、同じ経路へのセキュリティグループとネットワークACLの適用ルールを照合する。; learning概念=Flow LogsのREJECTとVPC設定による拒否の切り分け; learning理由=REJECTは拒否した設定の識別子を含まないため、フロー情報を基に実際の適用ルールを調べる。
- en: question SHA 459e84157b8a0d6c215209b0fd9bbc4ac8699a7c65b3bc7fd895a2dbd84a04fe; prompt=After a configuration change, VPC Flow Logs records REJECT for an ENI in a test environment. Bo; 正答choice=Identify the flow, ENI, and direction, then check the security group and network ACL rules that apply to ; learning概念=Distinguishing Flow Logs REJECT records from rejections caused by VPC configuration; learning理由=REJECT does not include the identifier of the configuration that rejected the traffic, so inspect the rules ac
- de: question SHA 01c474fcc435d3f2d1f4cc8153990324e38b53da466a900d6a54ca94136c8596; prompt=Nach einer Konfigurationsänderung hat VPC Flow Logs für eine ENI in einer Testumgebung REJECT a; 正答choice=Ermitteln Sie den Flow, die ENI und die Richtung und prüfen Sie anschließend die Regeln der Sicherheitsgr; learning概念=REJECT-Einträge in Flow Logs von Ablehnungen durch die VPC-Konfiguration unterscheiden; learning理由=REJECT enthält keine Kennung der Konfiguration, die den Datenverkehr abgelehnt hat. Prüfen Sie daher anhand de
- es: question SHA ff8c9fb37bdf0e362a351576184b4a53a1b47d588b017386c97b4a22f59d0d81; prompt=Tras cambiar una configuración, VPC Flow Logs registró REJECT para una ENI del entorno de prueb; 正答choice=Identifique el flujo, la ENI y la dirección, y después compruebe las reglas del grupo de seguridad y de l; learning概念=Distinguir los registros REJECT de Flow Logs de los rechazos causados por la configuración de la VPC; learning理由=REJECT no incluye el identificador de la configuración que rechazó el tráfico; por tanto, compruebe las reglas
- fr: question SHA 1ec67fda25b0ccd428c36639fa63da72e87b8fd55121ab6a2562581791480247; prompt=Après une modification de configuration, VPC Flow Logs a consigné REJECT pour une ENI dans l’en; 正答choice=Identifier le flux, l’ENI et le sens du trafic, puis vérifier les règles du groupe de sécurité et de l’AC; learning概念=Distinguer les enregistrements REJECT de Flow Logs des rejets causés par la configuration du VPC; learning理由=REJECT ne contient pas l’identifiant de la configuration à l’origine du rejet. Il faut donc vérifier les règle
- it: question SHA 3d478a26fd9c8039cab388cf9132e5517e3f81205c4ae0ceec5be9a778cafe7d; prompt=Dopo una modifica della configurazione, VPC Flow Logs ha registrato REJECT per un’ENI nell’ambi; 正答choice=Identificare il flusso, l’ENI e la direzione, quindi verificare le regole del gruppo di sicurezza e della; learning概念=Distinguere i record REJECT di Flow Logs dai rifiuti causati dalla configurazione del VPC; learning理由=REJECT non include l’identificatore della configurazione che ha rifiutato il traffico; occorre quindi controll
- ko: question SHA e11dc2c7c9e2f8fc6c9d568ed6d4f7b207a737ac88a8d21c57a0afc22d3969ce; prompt=구성을 변경한 뒤 테스트 환경의 ENI에 대해 VPC Flow Logs에 REJECT가 기록되었다. 최근 보안 그룹과 네트워크 ACL을 모두 변경했다. REJECT만으로 ; 正答choice=흐름, ENI, 방향을 확인한 다음 같은 경로에 적용되는 보안 그룹 및 네트워크 ACL 규칙을 점검한다.; learning概念=Flow Logs의 REJECT와 VPC 구성으로 인한 거부 구분; learning理由=REJECT에는 거부한 구성의 식별자가 포함되지 않으므로 흐름 정보를 바탕으로 실제 적용된 규칙을 확인해야 한다.
- pt: question SHA b4620b8dc9adc675118a5e49a138a4796a760477a23c484f58de13ac9b3dee28; prompt=Após uma alteração de configuração, o VPC Flow Logs registrou REJECT para uma ENI no ambiente d; 正答choice=Identifique o fluxo, a ENI e a direção e, em seguida, confira as regras do grupo de segurança e da ACL de; learning概念=Distinguir registros REJECT do Flow Logs de rejeições causadas pela configuração da VPC; learning理由=REJECT não inclui o identificador da configuração que rejeitou o tráfego; por isso, examine as regras efetivam
- zh-CN: question SHA a032c17cdafb069e5b904cb88869c2302543b5e4deef2e375cd901a86c102159; prompt=更改配置后，VPC Flow Logs 在测试环境中的一个 ENI 上记录了 REJECT。最近同时修改了安全组和网络 ACL。如何在不单凭 REJECT 判断是哪项控制拒绝流量的情况下，缩; 正答choice=确定流、ENI 和方向，然后核对同一路径上适用的安全组和网络 ACL 规则。; learning概念=区分 Flow Logs 的 REJECT 记录与 VPC 配置导致的拒绝; learning理由=REJECT 不包含执行拒绝的配置标识符，因此要根据流信息检查实际适用的规则。
- zh-TW: question SHA 5a068dd7526057a86d365c6ea0b1fc348302907e2bfff49eb217de7d6c0f95bc; prompt=變更組態後，VPC Flow Logs 在測試環境的一個 ENI 上記錄了 REJECT。最近同時修改了安全群組和網路 ACL。如何在不單憑 REJECT 判斷是哪項控制拒絕流量的情況下，縮; 正答choice=確認流量、ENI 和方向，再核對同一路徑上適用的安全群組和網路 ACL 規則。; learning概念=區分 Flow Logs 的 REJECT 記錄與 VPC 組態造成的拒絕; learning理由=REJECT 不包含執行拒絕的組態識別碼，因此要依據流量資訊檢查實際套用的規則。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|C|確認済み|PASS|
|en|確認済み|確認済み|確認済み|C|確認済み|PASS|
|de|確認済み|確認済み|確認済み|C|確認済み|PASS|
|es|確認済み|確認済み|確認済み|C|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|C|確認済み|PASS|
|it|確認済み|確認済み|確認済み|C|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|C|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|C|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|C|確認済み|PASS|

## scs-c03-d1-008

- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/securityhub/latest/userguide/controls-config-resources.html — AWS公式ドキュメント
- 誤答判断・具体的条件変更: A/B/Cはaggregator・待機・重要度変更でConfig recorderの対象型不足を解消しない。対象型を記録済みに変えると前提が変わる。
- locale別実読境界:
- ja: question SHA d3b63256455ef0a9a2d6cc9a1daa3783102b8b3eba61f85a24cd511bc99c27b2; prompt=Security Hub CSPMでAWS Configを利用するコントロールを有効にした。対象アカウント・リージョンには評価対象リソースがあり、別の型の評価は届いているが、この型はConf; 正答choice=対象アカウントとリージョンのConfigレコーダーで、そのコントロールが必要とするリソース型を記録する。; learning概念=Security Hub CSPMコントロールとAWS Configの記録対象; learning理由=Config依存のコントロールは、必要なリソース型の記録を有効にしてから対象を評価できる。
- en: question SHA 803e6653b0624b1d0c0ac47f079824a04803a81ebf98efeae5a4e35b7f173fa8; prompt=You enabled a Security Hub CSPM control that uses AWS Config. The target account and Region con; 正答choice=Configure the Config recorder in the target account and Region to record the resource type required by th; learning概念=Security Hub CSPM controls and AWS Config recording scope; learning理由=A control that depends on Config can evaluate a resource after recording of the required resource type is enab
- de: question SHA cec9364644d344019f168133657bcc2ba4e6e4b903581be6343da0f1c045b613; prompt=Sie haben ein Security Hub CSPM-Steuerelement aktiviert, das AWS Config verwendet. Das Zielkont; 正答choice=Konfigurieren Sie den Config-Recorder im Zielkonto und in der Zielregion so, dass er den vom Steuerelemen; learning概念=Security Hub CSPM-Steuerelemente und der Aufzeichnungsumfang von AWS Config; learning理由=Ein von Config abhängiges Steuerelement kann eine Ressource auswerten, sobald die Aufzeichnung des erforderlic
- es: question SHA 9a66f9955899e67ea9805e29874c90cb1279b0c814bc204980e0ab2cf73d19cc; prompt=Ha activado un control de Security Hub CSPM que utiliza AWS Config. La cuenta y la región de de; 正答choice=Configure el registrador de Config de la cuenta y la región de destino para que registre el tipo de recur; learning概念=Controles de Security Hub CSPM y ámbito de registro de AWS Config; learning理由=Un control que depende de Config puede evaluar un recurso una vez que se activa el registro del tipo de recurs
- fr: question SHA 61175abe093298738c0619baea893de693b2605f4f014bc761afe44eaaea4e70; prompt=Vous avez activé un contrôle Security Hub CSPM qui utilise AWS Config. Le compte et la région c; 正答choice=Configurer l’enregistreur Config du compte et de la région cibles pour qu’il enregistre le type de ressou; learning概念=Contrôles Security Hub CSPM et périmètre d’enregistrement d’AWS Config; learning理由=Un contrôle qui dépend de Config peut évaluer une ressource une fois l’enregistrement du type requis activé.
- it: question SHA 8c8343799423521e4ebd32edf8653f5d38c0ad4ba98c29ef53702c425e237629; prompt=Hai attivato un controllo di Security Hub CSPM che usa AWS Config. L’account e la regione di de; 正答choice=Configurare il registratore Config nell’account e nella regione di destinazione affinché registri il tipo; learning概念=Controlli Security Hub CSPM e ambito di registrazione di AWS Config; learning理由=Un controllo che dipende da Config può valutare una risorsa dopo aver abilitato la registrazione del tipo di r
- ko: question SHA e760bb7e9c087ea643cacb8c2db13b7a96d23e61ac3cc20253b856ec41fd3fbd; prompt=AWS Config를 사용하는 Security Hub CSPM 제어 항목을 활성화했다. 대상 계정과 리전에 평가할 리소스가 있고 다른 리소스 유형에 대한 평가는 도착하고 ; 正答choice=대상 계정과 리전의 Config 레코더에서 제어 항목에 필요한 리소스 유형을 기록한다.; learning概念=Security Hub CSPM 제어 항목과 AWS Config 기록 범위; learning理由=Config에 의존하는 제어 항목은 필요한 리소스 유형의 기록을 활성화한 후에 해당 리소스를 평가할 수 있다.
- pt: question SHA 8b1dc6068998efcff83d34a94c0a88f9b724a65cbc82ba8222f4b4f0784f9ef4; prompt=Você ativou um controle do Security Hub CSPM que usa o AWS Config. A conta e a região de destin; 正答choice=Configure o gravador do Config na conta e na região de destino para registrar o tipo de recurso exigido p; learning概念=Controles do Security Hub CSPM e escopo de registro do AWS Config; learning理由=Um controle que depende do Config pode avaliar um recurso depois que o registro do tipo necessário é ativado.
- zh-CN: question SHA 513f50da395cb5a4fed252de39f3c75f7a95ce1daf6080feb13a8acac6896f69; prompt=你启用了一个使用 AWS Config 的 Security Hub CSPM 控制项。目标账户和区域中存在待评估的资源，另一个资源类型的评估结果也已到达，但这种资源类型不在 Config ; 正答choice=在目标账户和区域的 Config 记录器中，记录该控制项所需的资源类型。; learning概念=Security Hub CSPM 控制项与 AWS Config 记录范围; learning理由=依赖 Config 的控制项必须先启用所需资源类型的记录，之后才能评估相应资源。
- zh-TW: question SHA bf0e2f9fa5b0c2b3e88c070140fab3bdf7a19f3380fdf0b0b82fa4bfe87df4f8; prompt=你啟用了使用 AWS Config 的 Security Hub CSPM 控制項。目標帳戶和區域中有待評估的資源，另一種資源類型的評估結果也已送達，但此資源類型不在 Config 記錄器的; 正答choice=在目標帳戶和區域的 Config 記錄器中，記錄該控制項所需的資源類型。; learning概念=Security Hub CSPM 控制項與 AWS Config 記錄範圍; learning理由=依賴 Config 的控制項必須先啟用必要資源類型的記錄，才能評估相應資源。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|D|確認済み|PASS|
|en|確認済み|確認済み|確認済み|D|確認済み|PASS|
|de|確認済み|確認済み|確認済み|D|確認済み|PASS|
|es|確認済み|確認済み|確認済み|D|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|D|確認済み|PASS|
|it|確認済み|確認済み|確認済み|D|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|D|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|D|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|D|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|D|確認済み|PASS|

## scs-c03-practice-03

- revision: 3 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/creating-trail-organization.html — AWS公式ドキュメント
- 誤答判断・具体的条件変更: B/C/Dは組織trailの新規member自動対象とmember側停止防止を満たさない。個別trail運用なら別管理になる。
- locale別実読境界:
- ja: question SHA 59c55486adb86aafe98987bccd884d7a6820afdaec08352c5270f439aa046149; prompt=監査チームはOrganizations全体の管理操作を、監査用のS3バケットに記録する。新しいメンバーを自動で対象に加え、メンバー側の管理者には記録の停止や証跡の削除を許さない。中央で構成す; 正答choice=組織の管理側で、すべてのリージョンの管理イベントを記録し、監査用S3バケットへ配信する組織証跡を作る。; learning概念=組織証跡のメンバーへの自動展開と管理権限; learning理由=組織証跡は追加されたメンバーにも適用され、メンバーは組織の証跡を変更・削除できない。
- en: question SHA 43b05e62d7fd1f636761430b9fa6dc407de33a109d343f3e6ed8373fc2ca697f; prompt=The audit team records management events across the entire organization in an audit S3 bucket. ; 正答choice=Create an organization trail from the organization's management account to record management events in al; learning概念=Automatic deployment of organization trails to member accounts and trail management permissions; learning理由=An organization trail applies to added members, and members cannot change or delete the organization's trail.
- de: question SHA e3fdac8c116763d4b0281e432aef8a0cbc06b18d1f19775f48a45affb0f1b0d1; prompt=Das Auditteam zeichnet Verwaltungsereignisse in der gesamten Organisation in einem S3-Bucket fü; 正答choice=Erstellen Sie im Verwaltungskonto der Organisation einen Organization Trail, der Verwaltungsereignisse in; learning概念=Automatische Anwendung von Organization Trails auf Mitgliedskonten und Berechtigungen zur Trail-Verwaltung; learning理由=Ein Organization Trail gilt auch für neu hinzugefügte Mitglieder; diese können den Organization Trail weder än
- es: question SHA 7e44b3f917e7a287f747e28eadbe502f88de8ff46b501b46412f43f7281825e2; prompt=El equipo de auditoría registra los eventos de administración de toda la organización en un buc; 正答choice=Crear un registro de seguimiento de la organización en la cuenta de administración de la organización par; learning概念=Aplicación automática de los registros de seguimiento de la organización a las cuentas miembro y permisos de administración de los registros; learning理由=El registro de seguimiento de la organización también se aplica a los miembros que se añadan, y estos no puede
- fr: question SHA 9f858a7dd8f71cfa7d71a9cfcd35c6280dff91655dd88bcdf60c88a2b343e2b7; prompt=L’équipe d’audit consigne les événements de gestion de toute l’organisation dans un compartimen; 正答choice=Créer une piste d’organisation depuis le compte de gestion de l’organisation afin d’enregistrer les événe; learning概念=Application automatique des pistes d’organisation aux comptes membres et autorisations de gestion des pistes; learning理由=Une piste d’organisation s’applique aussi aux nouveaux membres, qui ne peuvent ni la modifier ni la supprimer.
- it: question SHA 2ac9c8921d69795687ba4bfd48842084a6555447bd43bf80f57c9871f017acf5; prompt=Il team di audit registra gli eventi di gestione dell’intera organizzazione in un bucket S3 ded; 正答choice=Creare una traccia dell’organizzazione dall’account di gestione dell’organizzazione per registrare gli ev; learning概念=Applicazione automatica delle tracce dell’organizzazione agli account membro e autorizzazioni di gestione delle tracce; learning理由=La traccia dell’organizzazione si applica anche ai membri aggiunti, che non possono modificarla né eliminarla.
- ko: question SHA 21f92bd10b9d281be5ceae0ec459aa6ddf1d484cdd7861a03def08f4a94f458e; prompt=감사 팀은 조직 전체의 관리 이벤트를 감사용 S3 버킷에 기록한다. 새 멤버를 자동으로 포함하고 멤버 계정의 관리자가 기록을 중지하거나 증거를 삭제하지 못하게 해야 한다.; 正答choice=조직의 관리 계정에서 모든 리전의 관리 이벤트를 기록하고 감사용 S3 버킷으로 전송하는 조직 트레일을 생성한다.; learning概念=조직 트레일을 멤버 계정에 자동 적용하고 트레일 관리 권한을 설정; learning理由=조직 트레일은 새로 추가된 멤버에도 적용되며 멤버는 조직 트레일을 변경하거나 삭제할 수 없다.
- pt: question SHA a3ed4161faba37c2aa40bd0d93c2388ee66f04fd62e060a00c0b6bbf0078d88b; prompt=A equipe de auditoria registra os eventos de gerenciamento de toda a organização em um bucket d; 正答choice=Criar uma trilha da organização na conta de gerenciamento da organização para registrar eventos de gerenc; learning概念=Aplicação automática de trilhas da organização às contas-membro e permissões de gerenciamento das trilhas; learning理由=A trilha da organização também se aplica aos membros adicionados, e eles não podem alterá-la nem excluí-la.
- zh-CN: question SHA 341788fc6c6255d5f4ec0071a4934de28ca7bbc54b417867cd7b424fcef8c964; prompt=审计团队将整个组织的管理事件记录到审计用 S3 存储桶中。新成员必须自动纳入，且成员账户的管理员不得停止记录或删除证据。应在中央配置什么？; 正答choice=在组织管理账户中创建组织跟踪，记录所有区域的管理事件，并将其传输到审计用 S3 存储桶。; learning概念=组织跟踪向成员账户的自动扩展及跟踪管理权限; learning理由=组织跟踪会应用于新增成员，成员无法更改或删除组织跟踪。
- zh-TW: question SHA d00e36dd723d535c5d0478a76b6104151ed1606ab246cde7251efa556480352f; prompt=稽核團隊將整個組織的管理事件記錄在稽核用的 S3 儲存貯體中。新成員必須自動納入，且成員帳戶的管理員不得停止記錄或刪除稽核證據。應在中央進行什麼設定？; 正答choice=在組織的管理帳戶中建立組織追蹤，記錄所有區域的管理事件，並將其傳送至稽核用 S3 儲存貯體。; learning概念=組織追蹤自動套用至成員帳戶以及追蹤管理權限; learning理由=組織追蹤會套用至新增的成員，且成員無法變更或刪除組織追蹤。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|A|確認済み|PASS|
|en|確認済み|確認済み|確認済み|A|確認済み|PASS|
|de|確認済み|確認済み|確認済み|A|確認済み|PASS|
|es|確認済み|確認済み|確認済み|A|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|A|確認済み|PASS|
|it|確認済み|確認済み|確認済み|A|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|A|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|A|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|A|確認済み|PASS|

## scs-c03-practice-06

- revision: 3 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_data-sources.html — AWS公式ドキュメント
- 誤答判断・具体的条件変更: A/C/DはGuardDuty無効・Configのみ・S3 exportで基礎データソース条件不成立。GuardDutyを対象リージョンで有効化する前提が核心。
- locale別実読境界:
- ja: question SHA e81993f786affbcd9c890a914033e53b851ba28763322bb23d0d82d7bff93ff5; prompt=新規アカウントではVPC Flow Logsの永続配信も、管理イベントを保存する独自のCloudTrail証跡もまだ構成されていない。ネットワークや認証に関する異常をGuardDutyの基礎; 正答choice=対象リージョンでGuardDutyを有効にする。基礎データソースの収集のために、別の証跡やFlow Logs配信を先に作る必要はない。; learning概念=GuardDutyが独立した基礎データストリームを分析する; learning理由=GuardDutyはAWSが提供する基礎データの独立したストリームを利用する。
- en: question SHA 6ff026af25fcff396bb86c52607e7e6432ddea805088ff799cf576974aa78221; prompt=A new account has no persistent delivery of VPC Flow Logs and no custom CloudTrail trail config; 正答choice=Enable GuardDuty in the target Region. You do not need to first create another trail or configure Flow Lo; learning概念=GuardDuty analyzes independent foundational data streams; learning理由=GuardDuty uses independent streams of foundational data provided by AWS.
- de: question SHA 85576608b82a84d66bd12afd1dc4dff19778496414d30226b8e643ee9e99c43e; prompt=In einem neuen Konto sind weder eine dauerhafte Zustellung von VPC Flow Logs noch ein eigener C; 正答choice=Aktivieren Sie GuardDuty in der Zielregion. Sie müssen weder zuerst einen weiteren Trail erstellen noch d; learning概念=GuardDuty analysiert unabhängige Streams grundlegender Daten; learning理由=GuardDuty nutzt unabhängige Streams grundlegender Daten, die von AWS bereitgestellt werden.
- es: question SHA d30a48141c6b36689abea32f828aeffe91262b7a9f1aae2a92149c238fcb0af6; prompt=Una cuenta nueva aún no tiene la entrega persistente de VPC Flow Logs ni un registro de seguimi; 正答choice=Activar GuardDuty en la región de destino. No es necesario crear primero otro registro de seguimiento ni ; learning概念=GuardDuty analiza flujos independientes de datos fundamentales; learning理由=GuardDuty utiliza flujos independientes de datos fundamentales proporcionados por AWS.
- fr: question SHA 80df5afa631e9e13cd3226acc50e0855810dc10814e0803afc24253d735f17e7; prompt=Un nouveau compte n’a pas encore de livraison persistante de VPC Flow Logs ni de piste CloudTra; 正答choice=Activer GuardDuty dans la région cible. Il n’est pas nécessaire de créer d’abord une autre piste ni de co; learning概念=GuardDuty analyse des flux indépendants de données fondamentales; learning理由=GuardDuty utilise des flux indépendants de données fondamentales fournis par AWS.
- it: question SHA 286739f686d781aa7e6d0af413edf456067ef20a0d97c507ab3f4d356198f9a4; prompt=Un nuovo account non dispone ancora di distribuzione persistente di VPC Flow Logs né di una tra; 正答choice=Abilitare GuardDuty nella regione di destinazione. Non è necessario creare prima un’altra traccia o confi; learning概念=GuardDuty analizza flussi indipendenti di dati fondamentali; learning理由=GuardDuty usa flussi indipendenti di dati fondamentali forniti da AWS.
- ko: question SHA 05539065cdc06481dc4247dd9f4a6e1f82032a45117242576986e9a2248d4c28; prompt=새 계정에는 VPC Flow Logs의 지속적인 전송도, 관리 이벤트를 저장하는 자체 CloudTrail 트레일도 아직 구성되어 있지 않다. GuardDuty의 기본 데이; 正答choice=대상 리전에서 GuardDuty를 활성화한다. 기본 데이터 소스를 수집하기 위해 별도의 트레일이나 Flow Logs 전송을 먼저 만들 필요가 없다.; learning概念=GuardDuty는 독립된 기본 데이터 스트림을 분석한다; learning理由=GuardDuty는 AWS가 제공하는 독립된 기본 데이터 스트림을 사용한다.
- pt: question SHA 26a6e64d85e0af25651f55e1acc103cb45a77ecd6e899cb05974c52cbc2c9f7a; prompt=Uma nova conta ainda não tem entrega contínua do VPC Flow Logs nem uma trilha própria do CloudT; 正答choice=Ativar o GuardDuty na região de destino. Não é necessário criar outra trilha nem configurar primeiro a en; learning概念=O GuardDuty analisa fluxos independentes de dados fundamentais; learning理由=O GuardDuty usa fluxos independentes de dados fundamentais fornecidos pela AWS.
- zh-CN: question SHA cf7a3a3bbd8396b4fd22dea2c7bd1418a105089de2c0dbfd6c1e2752e6d38fad; prompt=新账户尚未配置 VPC Flow Logs 的持续传输，也没有用于保存管理事件的自定义 CloudTrail 跟踪。你想使用 GuardDuty 的基础数据源检测网络或身份验证异常。日志保留; 正答choice=在目标区域启用 GuardDuty。无需先创建其他跟踪或配置 Flow Logs 传输，即可收集其基础数据源。; learning概念=GuardDuty 会分析独立的基础数据流; learning理由=GuardDuty 使用 AWS 提供的独立基础数据流。
- zh-TW: question SHA a042f22873286bce1e0570ae20898799f13d82b325f28ec94e4015a4dec6dc33; prompt=新帳戶尚未設定 VPC Flow Logs 持續傳送，也沒有用來儲存管理事件的自訂 CloudTrail 追蹤。你想使用 GuardDuty 的基礎資料來源來偵測網路或驗證異常。日誌保留已另; 正答choice=在目標區域啟用 GuardDuty。收集其基礎資料來源前，不必先建立其他追蹤或設定 Flow Logs 傳送。; learning概念=GuardDuty 會分析獨立的基礎資料串流; learning理由=GuardDuty 使用 AWS 提供的獨立基礎資料串流。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|B|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B|確認済み|PASS|

### 2026-12-19 の再照合

問いかけと選択数の表現を再確認した。複数選択で重複指示を削った箇所は、残した問いで2つ選ぶと分かる。 対象は scs-c03-d1-005。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
