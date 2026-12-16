# SCS-C03 d1-025〜028 / d2-018〜023 gate草案（2026-12-16）

- ja SHA-256: 14b5f8b3beb8939aff5f79febeb4026b0b5d2bee71fee97446d45390ea995617
- en SHA-256: a7efe376793d8b8c70fd9025fb6b1a93005664bfb846015257470a3a21067bbb
- de SHA-256: 53deca78509c8e40444eb5da93ddee1737bf1c9313e66afe74b22815ee22b975
- es SHA-256: 89cf3371a8c5761b17ae84d7c5ae84874adabb05721d9714d2ad984f3cbb377a
- fr SHA-256: 017b045ae1e18fdc78da9f5cd300d772aa3e67fc6061fa8c9a89f26b7770ce19
- it SHA-256: 59907a273b3a349d821e4198533ec0242da6521c6d837e1e0fd1cb48fd1638a7
- ko SHA-256: 25db437066fb5c7778e39902014d625dbf14b50697ba9abec9621938e0fb5b67
- pt SHA-256: c9396a574d7b3fb2e6d126797b3d9640307e73c8aad93b4056812e23f0005416
- zh-CN SHA-256: babcada8a0cf617aa2602f09d5d16eba925cd3a62915585dce226a1858685eb8
- zh-TW SHA-256: c0b5c2be9c1ad33955e81a7535159dc3b64cc0e3a092e9010ca6b4d5ac8f5cd5

## scs-c03-d1-025
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html — VPC Flow Logs custom formatへpkt-srcaddrを加えsrcaddrと併せてNAT前後の送信元を区別する。
- 誤答判断・条件変更: A/B/Cはport、interface-id、srcaddr単独で元workload addressを保証しない。
- locale別実読境界:
- ja: question SHA f945e2e9656a571cbecaf589b8a31ff426c87b3c392e16f0cb34ad7d28da7f9e; prompt=検証環境のNATゲートウェイENIで取得したVPC Flow Logsを調べる。送信元の情報として中継のインターフェイスアドレスと元のパケットの送信元を区別し、複数のプライベートサ; 正答=カスタム形式にpkt-srcaddrを加え、srcaddrと併せて確認する。; learning=Flow Logsのインターフェイスとパケットレベルのアドレス / パケットレベルの元の送信元と、観測地点のインターフェイスに関係する送信元を比較できる。
- en: question SHA 1288da3e2558638d23fdd6a3f8882068c63753e5a8971acca9ba3cb1dcfadac7; prompt=You are analyzing VPC Flow Logs collected at the ENI of a NAT gateway in a test environmen; 正答=Add pkt-srcaddr to a custom format and examine it together with srcaddr.; learning=Interface-level and packet-level addresses in Flow Logs / This lets you compare the original packet-level source with the source associated with the
- de: question SHA a8fd66734bb5887388e116dbec02eb53c0c2c0afb9e508b410f9558be689904b; prompt=Sie analysieren VPC Flow Logs, die an der ENI eines NAT-Gateways in einer Testumgebung erf; 正答=pkt-srcaddr in ein benutzerdefiniertes Format aufnehmen und zusammen mit srcaddr untersuchen.; learning=Schnittstellen- und paketbezogene Adressen in Flow Logs / Damit lassen sich die ursprüngliche Quelle auf Paketebene und die mit der Schnittstelle am
- es: question SHA ead3f26b192cc6e363e4c82e6834a5428a95b139a32d306553d7d2d9ee08725a; prompt=Estás analizando VPC Flow Logs recopilados en la ENI de una puerta de enlace NAT en un ent; 正答=Añadir pkt-srcaddr a un formato personalizado y examinarlo junto con srcaddr.; learning=Direcciones a nivel de interfaz y de paquete en Flow Logs / Esto permite comparar el origen original a nivel de paquete con el origen asociado a la in
- fr: question SHA 7ae76b52787901da9ed3f44d47a4372ffe4bd6aec6359a39e3c3d2d5af8d86d2; prompt=Vous analysez des VPC Flow Logs collectés au niveau de l’ENI d’une passerelle NAT dans un ; 正答=Ajouter pkt-srcaddr à un format personnalisé et l’examiner avec srcaddr.; learning=Adresses au niveau de l’interface et du paquet dans les Flow Logs / Cela permet de comparer la source d’origine au niveau du paquet avec la source associée à
- it: question SHA dd1103da0a7fe5693a9b7f5c528622452a1cede05e2e0c8e6e9a4f07b80f6b4e; prompt=Stai analizzando VPC Flow Logs acquisiti sull’ENI di un gateway NAT in un ambiente di test; 正答=Aggiungere pkt-srcaddr a un formato personalizzato ed esaminarlo insieme a srcaddr.; learning=Indirizzi a livello di interfaccia e di pacchetto nei Flow Logs / Questo consente di confrontare l’origine originale a livello di pacchetto con l’origine as
- ko: question SHA 5b98c191f07aca27ae2fefa77bbc3fb747780122eb59feee4da41133fded3d23; prompt=테스트 환경의 NAT 게이트웨이 ENI에서 수집한 VPC Flow Logs를 분석한다. 중계 인터페이스 주소와 원래 패킷의 소스를 구분하고 여러 프라이빗 서브넷의; 正答=사용자 지정 형식에 pkt-srcaddr를 추가하고 srcaddr와 함께 확인한다.; learning=Flow Logs의 인터페이스 수준 주소와 패킷 수준 주소 / 패킷 수준의 원래 소스와 관찰 지점의 인터페이스와 관련된 소스를 비교할 수 있다.
- pt: question SHA e3ec8681897cfd4a232fa68f83a9343c7f3c8c9e191af91fc4d51e8570d69894; prompt=Você está analisando VPC Flow Logs coletados na ENI de um gateway NAT em um ambiente de te; 正答=Adicionar pkt-srcaddr a um formato personalizado e examiná-lo junto com srcaddr.; learning=Endereços no nível da interface e no nível do pacote nos Flow Logs / Isso permite comparar a origem original no nível do pacote com a origem associada à interf
- zh-CN: question SHA e1842bc7c49550bda14d198bf46701339f6c31fb85f20e64240b20ad65d35d7e; prompt=你正在分析测试环境中 NAT 网关 ENI 采集的 VPC Flow Logs。你需要区分中继接口地址和原始数据包的发送方，并对来自多个私有子网的通信进行分类。应向日志中添加什么？; 正答=在自定义格式中添加 pkt-srcaddr，并将其与 srcaddr 一起检查。; learning=Flow Logs 中的接口级地址与数据包级地址 / 这样可以比较数据包级别的原始发送方与观测点接口相关的发送方。
- zh-TW: question SHA 00cd3c3d6466cb6f9c8866d7f43a9a1fe7bdbdd7a7bcfba66eba586b0561a7e4; prompt=你正在分析測試環境中 NAT 閘道 ENI 擷取的 VPC Flow Logs。你需要區分中繼介面位址與原始封包來源，並分類來自多個私有子網路的通訊。應在日誌中新增什麼？; 正答=在自訂格式中加入 pkt-srcaddr，並與 srcaddr 一併檢查。; learning=Flow Logs 中的介面層級與封包層級位址 / 如此即可比較封包層級的原始來源與觀測點介面相關的來源。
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

## scs-c03-d1-026
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-access-logs.html — TCP終端をbackendに維持しbackend接続情報でTLS versionを記録する。
- 誤答判断・条件変更: A/B/CはFlow Logs/protocol、S3 policy、NLB TLS listener変更で実際のbackend終端情報を取らない。
- locale別実読境界:
- ja: question SHA dc4ef074bbba756e34c702c6b5e6a693c9fb2e8ed478a46de0a7ebade817b8c6; prompt=NLBでTCPリスナーを使い、暗号化されたトラフィックを変更せずバックエンドでTLSを終端する。NLBの従来のS3アクセスログを有効にしたが、通信のTLSバージョンが記録されない。; 正答=現在のTCPリスナーを維持し、実際にTLSを終端するバックエンドで接続の情報を記録する。; learning=NLBの従来のTLSアクセスログとバックエンド終端 / NLBが従来のTLSアクセスログを出すのはTLSリスナーで処理した通信である。今回のネゴシエーションはバックエンドで行う。
- en: question SHA 2bd30c1bdad38a5fe12081cf0f8a4c967e22d03e2c5842aa91340cc74bf5125e; prompt=An NLB uses a TCP listener and passes encrypted traffic through unchanged so that TLS is t; 正答=Keep the current TCP listener and record connection details at the backend that actually terminates ; learning=NLB legacy TLS access logs and backend TLS termination / The NLB produces legacy TLS access logs for traffic processed by a TLS listener. In this c
- de: question SHA bb6c897c172f243a3669c6e9100e3b69deaa4ebb402026f8086cf0ffcee27458; prompt=Ein NLB verwendet einen TCP-Listener und leitet verschlüsselten Datenverkehr unverändert a; 正答=Den aktuellen TCP-Listener beibehalten und die Verbindungsinformationen am Backend aufzeichnen, das ; learning=Legacy-TLS-Zugriffsprotokolle des NLB und TLS-Beendigung am Backend / Der NLB erzeugt Legacy-TLS-Zugriffsprotokolle für Datenverkehr, der von einem TLS-Listener
- es: question SHA e73a61f001b59a9e9698e2751e8ce906e2cce4c96c7b1940e8dce44f3fe326cd; prompt=Un NLB utiliza un listener TCP y reenvía el tráfico cifrado sin modificarlo para que TLS t; 正答=Mantener el listener TCP actual y registrar la información de la conexión en el backend que realment; learning=Registros de acceso TLS heredados del NLB y terminación de TLS en el b / El NLB genera registros de acceso TLS heredados para el tráfico procesado por un listener
- fr: question SHA f0a05447a73ab3011b2e2edad46df5b35a7a3ac45b7935f89a04a27ca0dadb24; prompt=Un NLB utilise un listener TCP et transmet le trafic chiffré sans le modifier afin que TLS; 正答=Conserver le listener TCP actuel et enregistrer les informations de connexion sur le backend qui ter; learning=Journaux d’accès TLS hérités du NLB et terminaison TLS sur le backend / Le NLB produit des journaux d’accès TLS hérités pour le trafic traité par un listener TLS.
- it: question SHA 1e084a9e1c8d01a2eb4f57b504f9dbd26c10860db1bdad97f13ab5480bbb955c; prompt=Un NLB usa un listener TCP e inoltra il traffico crittografato senza modificarlo, in modo ; 正答=Mantenere il listener TCP attuale e registrare le informazioni della connessione nel backend che ter; learning=Log di accesso TLS legacy dell’NLB e terminazione TLS nel backend / L’NLB genera log di accesso TLS legacy per il traffico elaborato da un listener TLS. In qu
- ko: question SHA 81614a3d8cc43d3291d499ca71e38ece1ee9001d1a16bae4f47da26db00dfb24; prompt=NLB에서 TCP 리스너를 사용하고 암호화된 트래픽을 변경하지 않은 채 백엔드로 전달하여 백엔드에서 TLS를 종료한다. NLB의 레거시 S3 액세스 로그를 활성화; 正答=현재 TCP 리스너를 유지하고 실제로 TLS를 종료하는 백엔드에서 연결 정보를 기록한다.; learning=NLB 레거시 TLS 액세스 로그와 백엔드 TLS 종료 / NLB가 레거시 TLS 액세스 로그를 생성하는 것은 TLS 리스너에서 처리한 트래픽이다. 이 경우 협상은 백엔드에서 수행된다.
- pt: question SHA f85ea39eecd24ec9fe4c0c5757abc4e598497da51fbcef0db575d2b4a3202124; prompt=Um NLB usa um listener TCP e encaminha o tráfego criptografado sem alteração para que o TL; 正答=Manter o listener TCP atual e registrar as informações da conexão no backend que realmente encerra o; learning=Logs de acesso TLS legados do NLB e encerramento de TLS no backend / O NLB gera logs de acesso TLS legados para o tráfego processado por um listener TLS. Neste
- zh-CN: question SHA 52500984ece6e47a5e4aafe54b45a5c59b2e2bdabe2fdf8cc441c0d413a731a3; prompt=NLB 使用 TCP 侦听器，并在不修改加密流量的情况下将其传递到后端，由后端终止 TLS。你已启用 NLB 的旧版 S3 访问日志，但日志中没有记录通信使用的 TLS 版本。在保; 正答=保留当前 TCP 侦听器，并在实际终止 TLS 的后端记录连接信息。; learning=NLB 旧版 TLS 访问日志与后端 TLS 终止 / NLB 只会为由 TLS 侦听器处理的通信生成旧版 TLS 访问日志。本场景中的协商发生在后端。
- zh-TW: question SHA 80ab2a0ce7207b0628a1e6da91fc80a5c9932922d55593b77965a99277abe0c7; prompt=NLB 使用 TCP 接聽器，並在不修改加密流量的情況下將其傳遞至後端，由後端終止 TLS。你已啟用 NLB 的舊版 S3 存取日誌，但通訊所使用的 TLS 版本沒有被記錄。在維持; 正答=維持目前的 TCP 接聽器，並在實際終止 TLS 的後端記錄連線資訊。; learning=NLB 舊版 TLS 存取日誌與後端 TLS 終止 / NLB 只會為由 TLS 接聽器處理的流量產生舊版 TLS 存取日誌。本案例中的交涉發生在後端。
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

## scs-c03-d1-027
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/AmazonS3/latest/userguide/enable-server-access-logging.html — S3 server access logsは同一account/regionのlog destinationへ初回配信し中央へ別処理で集める。
- 誤答判断・条件変更: A/B/Dはcross-region/account direct delivery・CORSで初回配送要件を満たさない。
- locale別実読境界:
- ja: question SHA 47965165c7abc17bd9d716afcb3212025d030ed279b58720987c87a9de99553d; prompt=S3のアクセスログを有効にしたが、宛先に使いたい監査バケットは別アカウント・別リージョンにある。S3サーバーアクセスログの方式を維持し、中央監査側にも後でログを集める。最初の配信先; 正答=ソースと同じアカウント・リージョンにログ配信を許可した宛先を作り、中央の保管は別の処理で行う。; learning=S3サーバーアクセスログの配信先のアカウントとリージョン / 最初のアクセスログ配信の要件を満たし、中央集約は保存後に設計できる。
- en: question SHA fadc348b0076a78a241bd44575104ae066d98bcf819ac480c1b86cdfa1b7c5ef; prompt=S3 access logging is enabled, but the audit bucket intended as the destination is in a dif; 正答=Create a destination that allows log delivery in the same account and Region as the source, and cent; learning=The account and Region of the destination for S3 server access logs / This satisfies the requirements for the initial access log delivery; central aggregation c
- de: question SHA e9c2842d72ec44eda18d2bac5287c8840a14952753c6d565841ef782393657b0; prompt=Die S3-Zugriffsprotokollierung ist aktiviert, aber der als Ziel vorgesehene Audit-Bucket b; 正答=Ein Ziel erstellen, das die Protokollübermittlung im selben Konto und in derselben Region wie die Qu; learning=Konto und Region des Ziels für S3-Serverzugriffsprotokolle / Damit werden die Anforderungen für die anfängliche Übermittlung der Zugriffsprotokolle erf
- es: question SHA 7fc5defda914f3980d6020558eb606fb7d948631867728f495483778e05ba562; prompt=Se ha habilitado el registro de acceso de S3, pero el bucket de auditoría que se desea uti; 正答=Crear un destino que permita la entrega de logs en la misma cuenta y Región que el origen, y central; learning=La cuenta y la Región del destino de los logs de acceso del servidor d / Esto cumple los requisitos de la entrega inicial de los logs de acceso; la agregación cent
- fr: question SHA 9b491ed52a8a23a750eb05594b38ef36f950545789de0671e98cede4f9a0cd4e; prompt=La journalisation des accès S3 est activée, mais le compartiment d’audit prévu comme desti; 正答=Créer, dans le même compte et la même Région que la source, une destination autorisant la livraison ; learning=Compte et Région de la destination des journaux d’accès du serveur S3 / Cette solution satisfait les exigences de la livraison initiale des journaux d’accès ; l’a
- it: question SHA 3de4f396d4485f1dac977c5975dd25717e2a64b682fa1ab4a435a40cac1261cc; prompt=La registrazione degli accessi S3 è abilitata, ma il bucket di audit che si desidera usare; 正答=Creare una destinazione che consenta la consegna dei log nello stesso account e nella stessa Regione; learning=Account e Regione della destinazione dei log di accesso al server S3 / Questa soluzione soddisfa i requisiti della consegna iniziale dei log di accesso; l’aggreg
- ko: question SHA f7c9de487b09b328c37fa88c5403c244fcdd3265ecd81dcb26bcf00cd3d85465; prompt=S3 액세스 로깅을 활성화했지만 대상으로 사용하려는 감사 버킷이 다른 계정과 리전에 있습니다. S3 서버 액세스 로깅 방식을 유지하면서 나중에 중앙 감사 측에도 ; 正答=소스와 동일한 계정과 리전에 로그 전달을 허용하는 대상을 만들고, 중앙 저장은 별도의 처리로 수행합니다.; learning=S3 서버 액세스 로그 대상의 계정과 리전 / 최초 액세스 로그 전달 요구 사항을 충족하며, 로그를 저장한 후 중앙 집계를 설계할 수 있습니다.
- pt: question SHA 6fe946019db602cabee25b86a423856ecf6da3d16bc45864cf6a3bb5047982e7; prompt=O registro de acesso do S3 foi habilitado, mas o bucket de auditoria que deveria ser usado; 正答=Criar um destino que permita a entrega de logs na mesma conta e Região da origem e centralizar o arm; learning=A conta e a Região do destino dos logs de acesso do servidor do S3 / Isso atende aos requisitos da entrega inicial dos logs de acesso; a agregação central pode
- zh-CN: question SHA fea26c42b1b446f1fc49e03d99a18312d8bc4bf85f8af8593a739ad906e0254a; prompt=已启用 S3 访问日志记录，但计划用作目标的审计存储桶位于不同的账户和区域。必须继续使用 S3 服务器访问日志方式，并在之后将日志收集到中央审计侧。应准备什么作为初始交付目标？; 正答=在与源存储桶相同的账户和区域中创建允许日志交付的目标，并通过其他处理方式集中存储日志。; learning=S3 服务器访问日志目标的账户和区域 / 这满足初始访问日志交付的要求；日志存储后再设计中央汇总即可。
- zh-TW: question SHA e8e74d8b4ffeecb881de8815c62f4c465479f98b116708d11c0ca1e434a1d499; prompt=已啟用 S3 存取日誌，但計畫用作目的地的稽核儲存貯體位於不同的帳戶和區域。必須繼續使用 S3 伺服器存取日誌方式，並在之後將日誌收集到中央稽核端。應準備什麼作為初始傳送目的地？; 正答=在與來源儲存貯體相同的帳戶和區域中建立允許日誌傳送的目的地，並透過其他處理方式集中儲存日誌。; learning=S3 伺服器存取日誌目的地的帳戶和區域 / 這符合初始存取日誌傳送的要求；日誌儲存後再設計中央彙整即可。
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

## scs-c03-d1-028
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/securityhub/latest/userguide/automation-rules.html — Security Hub automation ruleでfinding属性に一致する重要資産のseverityを変更する。
- 誤答判断・条件変更: A/B/Dは集約・workflow resolved・control無効化で重大度だけを変えない。
- locale別実読境界:
- ja: question SHA c18be5ae39145c9d72e1d86d5f9712495df69bf5807a76a67f699b73c550c370; prompt=Security Hub CSPMに同種の検出結果が多数ある。資産の重要度は所見の属性で識別でき、特定の重要資産で発生したものだけ重大度を引き上げて担当者に見せたい。構成チェックや; 正答=所見の属性で重要資産を選び、重大度を変更するSecurity Hub CSPMの自動化ルールを設定する。; learning=所見の条件を使って重大度の属性を更新するCSPM自動化ルール / 該当する所見だけのトリアージ属性を変更し、元の構成評価の条件は維持できる。
- en: question SHA 8644da9ff22de780d12d3bd09c3806e9345ace1546687205bbda3cf806b4bc57; prompt=Security Hub CSPM has many findings of the same type. The importance of an asset can be id; 正答=Select critical assets by using finding attributes and configure a Security Hub CSPM automation rule; learning=A CSPM automation rule that updates severity attributes based on findi / This changes triage attributes only for matching findings while preserving the original co
- de: question SHA 1c0747eff13d8a5b31fd3bc47661c52b97eef207fa2b739d63dafc9c03beec90; prompt=Security Hub CSPM enthält zahlreiche Ergebnisse desselben Typs. Die Wichtigkeit einer Ress; 正答=Kritische Ressourcen anhand der Ergebnisattribute auswählen und eine Security Hub CSPM-Automatisieru; learning=Eine CSPM-Automatisierungsregel, die Severity-Attribute anhand von Erg / Damit werden nur bei passenden Ergebnissen die Triage-Attribute geändert, während die ursp
- es: question SHA 09d0b5a569ca6a47fb9939c7877157c40cacadf2359a59c8596dd01406e8956d; prompt=Security Hub CSPM contiene muchos resultados del mismo tipo. La importancia de un activo s; 正答=Seleccionar los activos críticos mediante los atributos de los resultados y configurar una regla de ; learning=Regla de automatización de CSPM que actualiza los atributos de graveda / Esto cambia los atributos de triaje solo de los resultados coincidentes y conserva las con
- fr: question SHA 77095c30d0e4ebe0a0c9e3f9098e08ca2016f454dc68351c045376a47218f4ba; prompt=Security Hub CSPM contient de nombreux résultats du même type. L’importance d’une ressourc; 正答=Sélectionner les ressources critiques à l’aide des attributs des résultats et configurer une règle d; learning=Règle d’automatisation CSPM qui met à jour les attributs de gravité se / Cela modifie les attributs de triage uniquement pour les résultats correspondants, tout en
- it: question SHA 7e1825efd3ded0c400e65d2e73aedadab86d22a8d5155c8445255d7a06e27a11; prompt=Security Hub CSPM contiene numerosi risultati dello stesso tipo. L’importanza di un asset ; 正答=Selezionare gli asset critici usando gli attributi dei risultati e configurare una regola di automaz; learning=Regola di automazione CSPM che aggiorna gli attributi di gravità in ba / Questa operazione modifica gli attributi di triage solo dei risultati corrispondenti, mant
- ko: question SHA 165f3f89ac48801bc0310319e08eb00a9ee43616e6a9f4420d77eb6f5e113a72; prompt=Security Hub CSPM에 동일한 유형의 결과가 많이 있습니다. 결과 속성으로 자산의 중요도를 식별할 수 있으며, 특정 중요 자산에서 발생한 결과만 심각도; 正答=결과 속성으로 중요 자산을 선택하고 심각도를 변경하는 Security Hub CSPM 자동화 규칙을 구성합니다.; learning=결과 조건을 사용해 심각도 속성을 업데이트하는 CSPM 자동화 규칙 / 일치하는 결과의 트리아지 속성만 변경하면서 기존 구성 평가 조건은 유지할 수 있습니다.
- pt: question SHA 92701ee7a3e925e9fdcf2f14520606d882d1e662fbf4424b763a506689934104; prompt=O Security Hub CSPM contém muitos resultados do mesmo tipo. A importância do ativo pode se; 正答=Selecionar os ativos críticos usando os atributos dos resultados e configurar uma regra de automação; learning=Regra de automação de CSPM que atualiza atributos de gravidade com bas / Isso altera os atributos de triagem somente dos resultados correspondentes, preservando as
- zh-CN: question SHA 5f133d1276fc395ab5f9dafa81ed916dca6bf7f322bcf8d12987f033234773eb; prompt=Security Hub CSPM 中存在大量同类调查结果。可以通过调查结果的属性识别资产的重要性，并且只希望提高特定关键资产所产生调查结果的严重性，将其显示给负责人。配置检查和其; 正答=使用调查结果属性选择关键资产，并配置 Security Hub CSPM 自动化规则来更改严重性。; learning=使用调查结果条件更新严重性属性的 CSPM 自动化规则 / 这只更改匹配调查结果的分诊属性，同时保留原有配置评估条件。
- zh-TW: question SHA 60c07b53e8c2adc9b5c10d6df71b802d04b58fc27f1a697baa45bb6353ff91ba; prompt=Security Hub CSPM 中有許多同類型的結果。可以透過結果屬性識別資產的重要性，而且只希望提高特定重要資產所產生結果的嚴重性，並將其顯示給負責人員。組態檢查和其他結果的; 正答=使用結果屬性選取重要資產，並設定 Security Hub CSPM 自動化規則來變更嚴重性。; learning=依結果條件更新嚴重性屬性的 CSPM 自動化規則 / 這只會變更相符結果的分流屬性，同時保留原本的組態評估條件。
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

## scs-c03-d2-018
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html — ASG instanceをStandbyへ移しdesired capacityを減らさずALBから外し代替を起動する。
- 誤答判断・条件変更: B/C/Dはscale-in protection、通常置換、desired減少で容量維持と保全を満たさない。
- locale別実読境界:
- ja: question SHA 6c176e7d4e30e45a8e9aec1e16f32a9aee2a26a9ea3f5a1eedcd40ef1bff463c; prompt=ALB配下のEC2 Auto Scalingグループの一台を保全する。ホストは稼働させて調査し、負荷分散から外す。同時に現在の希望容量を維持して正常な代替ホストを追加したい。必要な; 正答=対象をStandbyに移し、希望容量を減らさない。; learning=Standbyへの移行と希望容量を減らさない選択 / 対象は負荷分散から外れるが終了されない。グループは希望容量を満たす代替を起動する。
- en: question SHA c02c0bb72e44c667ac8ae34d88a8259dd3e45430fe6f96107f6e3255c8250446; prompt=One EC2 instance in an Auto Scaling group behind an ALB must be preserved. The host must r; 正答=Move the instance to Standby without reducing the desired capacity.; learning=Moving an instance to Standby without reducing desired capacity / The instance is removed from load balancing without being terminated. The group launches a
- de: question SHA 6475d6077018ff8a9472634eb74bdbcb15eb8e4682cba98fe9104cf6a0f9808c; prompt=Eine EC2-Instance in einer Auto Scaling-Gruppe hinter einem ALB muss erhalten bleiben. Der; 正答=Die Instance in Standby versetzen, ohne die gewünschte Kapazität zu verringern.; learning=In Standby wechseln, ohne die gewünschte Kapazität zu verringern / Die Instance wird aus dem Load Balancing entfernt, aber nicht beendet. Die Gruppe startet
- es: question SHA 2e28cdb312368a0660299c1b49695bb22f21cba097a96b1c5fac9857c9e148e4; prompt=Se debe conservar una instancia de EC2 de un grupo de EC2 Auto Scaling situado detrás de u; 正答=Mover la instancia a Standby sin reducir la capacidad deseada.; learning=Mover a Standby sin reducir la capacidad deseada / La instancia se retira del balanceo de carga sin terminarse. El grupo inicia un reemplazo
- fr: question SHA 6a7d9252e598a688fb645e078c6c066d6c5117ca634b690ead2ec340e28782bd; prompt=Une instance EC2 d’un groupe EC2 Auto Scaling placé derrière un ALB doit être préservée. L; 正答=Placer l’instance en Standby sans réduire la capacité souhaitée.; learning=Passage en Standby sans réduction de la capacité souhaitée / L’instance est retirée de l’équilibrage de charge sans être arrêtée. Le groupe lance un re
- it: question SHA b86765ce266c4b8eddcbd0986aa9a1b44fbbdf33dbd31f43df363b1895e38846; prompt=È necessario preservare un’istanza EC2 di un gruppo EC2 Auto Scaling dietro un ALB. L’host; 正答=Spostare l’istanza in Standby senza ridurre la capacità desiderata.; learning=Passare a Standby senza ridurre la capacità desiderata / L’istanza viene rimossa dal bilanciamento del carico senza essere terminata. Il gruppo avv
- ko: question SHA b7a3397a95c0ec5575724b4a50d030eca3ea10a5d6748e92d62626c4a472bd26; prompt=ALB 뒤에 있는 EC2 Auto Scaling 그룹의 인스턴스 하나를 보존해야 합니다. 호스트는 조사할 수 있도록 실행 상태로 유지하되 로드 밸런싱에서는 제거해; 正答=대상 인스턴스를 Standby로 이동하고 희망 용량은 줄이지 않습니다.; learning=희망 용량을 줄이지 않고 Standby로 이동하기 / 대상은 로드 밸런싱에서 제거되지만 종료되지는 않습니다. 그룹은 희망 용량을 충족할 대체 인스턴스를 시작합니다.
- pt: question SHA 47fa5f0928d8a769e9ac9b13462c8ecd2d1aef8f655c76876f404354879097cf; prompt=Uma instância do EC2 em um grupo do EC2 Auto Scaling atrás de um ALB precisa ser preservad; 正答=Mover a instância para Standby sem reduzir a capacidade desejada.; learning=Mover para Standby sem reduzir a capacidade desejada / A instância é removida do balanceamento de carga sem ser encerrada. O grupo inicia uma sub
- zh-CN: question SHA 1c1f8298678ca1cc99aa4b096be7c377e26e2d661870bd1c454df3b2273b1ff8; prompt=需要保留 ALB 后面 Auto Scaling 组中的一台 EC2 实例。该主机必须继续运行以便调查，同时从负载均衡中移除。与此同时，需要通过添加健康的替代主机来维持当前的期望容; 正答=将该实例移至 Standby，但不要减少期望容量。; learning=移至 Standby 且不减少期望容量 / 该实例会从负载均衡中移除，但不会被终止。组会启动替代实例以满足期望容量。
- zh-TW: question SHA 110208a3f4677c2e9c199ea66340086e9bbc01da65d9361a9e45a7e20765e7b5; prompt=需要保留 ALB 後方 Auto Scaling 群組中的一個 EC2 執行個體。主機必須持續執行以便調查，同時從負載平衡中移除。此外，還要透過新增健康的替代主機來維持目前的所需容; 正答=將執行個體移至 Standby，但不要降低所需容量。; learning=移至 Standby 且不降低所需容量 / 執行個體會從負載平衡中移除，但不會被終止。群組會啟動替代執行個體以滿足所需容量。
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

## scs-c03-d2-019
- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html — 調査計画に沿うSCPで通常主体の対象変更を拒否し調査role経路を別管理する。
- 誤答判断・条件変更: B/C/Dは組織脱退、Config検知、調査role boundaryで既存業務roleの変更を一時抑止しない。
- locale別実読境界:
- ja: question SHA d0e375797c4e549f7a1814521545fe7843a0097887d7658ed408ea942c29cd4c; prompt=自社のメンバーアカウントで複数の未承認の変更が見つかった。個別IAMポリシーの洗い出しを待たず、普通の業務ロールによるリソース変更を一時的に抑える。分離した調査ロールは証拠を閲覧で; 正答=対象アカウントへ調査計画に沿ったSCPを適用し、通常主体の対象変更を拒否しながら調査経路を検証する。; learning=アカウント単位の権限の上限と調査経路 / 複数のIAMロールへ一括で制約を適用し、許可済みの調査用アクセスは個別に確認できる。
- en: question SHA 68afe866f9736483c7d7a22acfef49d222c19b51d0943d49bbe086ec630ea585; prompt=Multiple unauthorized changes have been found in one of the company's member accounts. Wit; 正答=Apply an SCP to the account according to the investigation plan, deny the targeted changes by ordina; learning=Account-level permission limits and the investigation access path / This applies constraints to multiple IAM roles at once, while approved investigation acces
- de: question SHA 31b7d04acee29985b2d1fe9f4ac92f35b3c263c44182f80b6a5da7fbb65616a5; prompt=In einem Mitgliedskonto des Unternehmens wurden mehrere nicht autorisierte Änderungen fest; 正答=Eine SCP gemäß dem Untersuchungsplan auf das Konto anwenden, die Zieländerungen durch normale Princi; learning=Berechtigungsgrenze auf Kontoebene und Zugriffspfad der Untersuchung / Damit werden Einschränkungen gleichzeitig auf mehrere IAM-Rollen angewendet, während der g
- es: question SHA bb9b894ccf9d982cd6e06c17cb8cd978abbe5e51c00cc57d782fb4ce1484d23e; prompt=Se han encontrado varios cambios no autorizados en una cuenta miembro de la empresa. Sin e; 正答=Aplicar una SCP a la cuenta de acuerdo con el plan de investigación, denegar los cambios objetivo re; learning=Límite de permisos a nivel de cuenta y ruta de acceso de la investigac / Esto aplica restricciones a varios roles de IAM a la vez, mientras que el acceso de invest
- fr: question SHA 42ecb66cbd99ff0e1feeeab18362db15f913d8e1962315adb11a7bc3e18bd570; prompt=Plusieurs modifications non autorisées ont été découvertes dans l’un des comptes membres d; 正答=Appliquer une SCP au compte conformément au plan d’investigation, refuser les modifications ciblées ; learning=Limite d’autorisations au niveau du compte et chemin d’accès de l’inve / Cette mesure applique des restrictions à plusieurs rôles IAM à la fois, tandis que l’accès
- it: question SHA d80847ec02ac639626eba4745065485e29f17ee232721da80a5e886faab9e2eb; prompt=In uno degli account membro dell’azienda sono state rilevate diverse modifiche non autoriz; 正答=Applicare una SCP all’account secondo il piano di analisi, negare le modifiche interessate effettuat; learning=Limite delle autorizzazioni a livello di account e percorso di accesso / In questo modo si applicano vincoli contemporaneamente a più ruoli IAM, mentre l’accesso d
- ko: question SHA c9429548efe0d89eec42eb8148d1811d0f1cac65613da7da0714d98585b9e301; prompt=회사의 한 멤버 계정에서 여러 건의 무단 변경이 발견되었습니다. 개별 IAM 정책을 모두 확인할 때까지 기다리지 않고 일반 업무 역할이 리소스를 변경하지 못하도록; 正答=조사 계획에 따라 해당 계정에 SCP를 적용하고 일반 주체의 대상 변경을 거부하면서 조사 액세스 경로를 검증합니다.; learning=계정 수준 권한 상한과 조사 액세스 경로 / 여러 IAM 역할에 한 번에 제약을 적용하고 승인된 조사 액세스는 별도로 확인할 수 있습니다.
- pt: question SHA 6772602b2b45d55ca9d62df8a5926d3fcd4065b4a86147ddb255278de618f8e9; prompt=Várias alterações não autorizadas foram encontradas em uma conta-membro da empresa. Sem es; 正答=Aplicar uma SCP à conta de acordo com o plano de investigação, negar as alterações-alvo feitas por e; learning=Limite de permissões no nível da conta e caminho de acesso da investig / Isso aplica restrições a várias funções do IAM de uma só vez, enquanto o acesso de investi
- zh-CN: question SHA 3ad2517c720ee579139c34461f855cb102a22222fd32b0e9d347b9fd94199bac; prompt=在公司的一个成员账户中发现了多项未经授权的更改。在等待逐一清查 IAM policy 之前，需要暂时抑制普通业务角色对资源的更改。独立的调查角色仍必须能够查看证据。应采用哪项措施？; 正答=根据调查计划向该账户应用 SCP，拒绝普通主体进行目标更改，同时验证调查访问路径。; learning=账户级权限上限和调查访问路径 / 这可以一次性对多个 IAM 角色施加限制，同时单独验证已批准的调查访问。
- zh-TW: question SHA e2a8602f6c82c25c593e64a2502ce6e057d191c251fde04fc14af57c7bb05b0d; prompt=在公司的一個成員帳戶中發現多項未經授權的變更。在等待逐一清查 IAM policy 前，需要暫時抑制一般業務角色對資源的變更。獨立的調查角色仍必須能夠檢視證據。應採取哪項措施？; 正答=依調查計畫將 SCP 套用至該帳戶，拒絕一般主體進行目標變更，同時驗證調查存取路徑。; learning=帳戶層級的權限上限和調查存取路徑 / 這可以一次對多個 IAM 角色套用限制，同時個別驗證已核准的調查存取。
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

## scs-c03-d2-020
- revision: 1 / 正答: C
- AWS根拠: https://aws.amazon.com/security/vulnerability-reporting/ — 公開URL・時刻・影響を整理してAWS Trust & Safety abuse reportへ通報する。
- 誤答判断・条件変更: A/B/Dは外部account制御、自社CloudTrail対象化、脆弱性窓口分類で不正利用報告を誤る。
- locale別実読境界:
- ja: question SHA 7ef2b450173909a5cec23cae85a17662ab3bf14b2b723d6816a0cbc4983abe2b; prompt=調査で、自社の組織に属さない第三者のAWS上の公開サービスが、自社利用者を狙ったなりすましページを提供していると確認した。自社側の保護は済んでいる。第三者のアカウントやAWSサービ; 正答=観測した公開URL、時刻、影響などを整理し、AWS Trust & Safetyの不正利用報告窓口へ連絡する。; learning=AWS上の第三者による不正利用とAWS製品脆弱性の報告窓口 / 第三者がAWSを利用した不正行為は、AWS製品の脆弱性の報告とは別の経路で扱える。
- en: question SHA 4ab35bc014b5182dc39e5a768178b8fa3e96b4bc7048519a6e2e3107663ebde5; prompt=An investigation confirmed that a public service on AWS operated by a third party outside ; 正答=Organize the observed public URL, timestamps, impact, and other details, then contact the AWS Trust ; learning=Reporting third-party abuse on AWS versus vulnerabilities in AWS produ / Abusive activity conducted by a third party using AWS is handled through a channel separat
- de: question SHA 99afee56aac07e03b2daafce690c0a752097cb3c99c1bbfdf51e42bfb1ebbdb7; prompt=Eine Untersuchung hat bestätigt, dass ein öffentlicher Service in AWS, der von einem Dritt; 正答=Die beobachtete öffentliche URL, Zeitstempel, Auswirkungen und weitere Informationen zusammenstellen; learning=Melden von Drittanbieter-Missbrauch in AWS im Vergleich zu Sicherheits / Missbräuchliche Aktivitäten eines Drittanbieters unter Verwendung von AWS werden über eine
- es: question SHA fb5b7fc0f9198dcb1799474c5feeca888cc65fd5054c4cdf24441634d94da91e; prompt=Una investigación confirmó que un servicio público de AWS operado por un tercero ajeno a s; 正答=Organizar la URL pública observada, las marcas de tiempo, el impacto y otros detalles, y ponerse en ; learning=Denunciar abusos de terceros en AWS frente a vulnerabilidades de produ / Las actividades abusivas realizadas por un tercero mediante AWS se gestionan a través de u
- fr: question SHA 69ff688a5acef7e4e28672058208f861c544e6104271599ae102b408c7d1700e; prompt=Une enquête a confirmé qu’un service public sur AWS, exploité par un tiers n’appartenant p; 正答=Rassembler l’URL publique observée, les horodatages, l’impact et les autres informations, puis conta; learning=Signaler un abus commis par un tiers sur AWS par opposition aux vulnér / Les activités abusives menées par un tiers utilisant AWS sont traitées par un canal distin
- it: question SHA 5a52fe9d0ff30e45cbcc82e3cafbcf6209e23c34542728ca54f62f7feb50fb81; prompt=Un’indagine ha confermato che un servizio pubblico su AWS, gestito da una terza parte este; 正答=Organizzare l’URL pubblico osservato, gli orari, l’impatto e gli altri dettagli, quindi contattare i; learning=Segnalazione di abusi di terze parti su AWS rispetto alle vulnerabilit / Le attività abusive svolte da una terza parte utilizzando AWS vengono gestite tramite un c
- ko: question SHA 18e25e1e17a2a261018fcfc9ca3921940dc6ec5ac57de66ff076bbf4bb2aa652; prompt=조사 결과, 조직에 속하지 않은 제3자가 AWS에서 운영하는 공개 서비스가 조직 사용자를 노린 사칭 페이지를 제공하는 것으로 확인되었습니다. 조직 측의 보호 조치; 正答=관찰한 공개 URL, 시간, 영향 등의 정보를 정리한 후 AWS Trust & Safety의 악용 신고 채널에 연락합니다.; learning=AWS에서 발생한 제3자 악용과 AWS 제품 취약성의 신고 / 제3자가 AWS를 이용해 수행한 악용 행위는 AWS 제품의 취약성 신고와는 별도의 채널에서 처리됩니다.
- pt: question SHA a1116d945996f37f120dad1503efb5db4ca7bfef64fe25cb8e58adeb8f729be1; prompt=Uma investigação confirmou que um serviço público na AWS, operado por um terceiro que não ; 正答=Organizar a URL pública observada, os horários, o impacto e outros detalhes e entrar em contato com ; learning=Denúncia de abuso de terceiros na AWS versus vulnerabilidades de produ / Atividades abusivas realizadas por terceiros usando a AWS são tratadas por um canal separa
- zh-CN: question SHA 4b8b68eb79b400e23473905ea7c9443ab141719a54b29a3dd3700f543835b48e; prompt=调查确认，AWS 上由组织外第三方运营的公开服务正在提供针对本组织用户的仿冒页面。本组织一侧的防护已经完成。在不访问第三方账户或 AWS 服务本身的情况下，应采取什么措施？; 正答=整理观测到的公开 URL、时间、影响等信息，然后联系 AWS Trust & Safety 的滥用举报渠道。; learning=报告 AWS 上第三方的滥用行为与 AWS 产品漏洞 / 第三方利用 AWS 实施的滥用行为，应通过不同于 AWS 产品漏洞报告的渠道处理。
- zh-TW: question SHA 6249c63e51003c36fd4a823ac6c52809cf390f2b0fa6c30401ea9994e4d5e80f; prompt=調查確認，AWS 上由組織外第三方營運的公開服務，正在提供針對本組織使用者的仿冒頁面。本組織一側的防護已完成。在不存取第三方帳戶或 AWS 服務本身的情況下，應採取什麼措施？; 正答=整理觀測到的公開 URL、時間、影響等資訊，然後聯絡 AWS Trust & Safety 的濫用檢舉管道。; learning=回報 AWS 上第三方的濫用行為與 AWS 產品漏洞 / 第三方利用 AWS 實施的濫用行為，應透過不同於 AWS 產品漏洞回報的管道處理。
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

## scs-c03-d2-021
- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/lambda/latest/api/API_UpdateEventSourceMapping.html — 対象SQS event source mappingだけをdisableし別経路Lambdaとqueue内容を維持する。
- 誤答判断・条件変更: A/B/Cはreserved concurrency、purge、visibility timeoutで対象mappingだけ止めない。
- locale別実読境界:
- ja: question SHA 2be1284a7a2167e64323ce52970bb4eae9924e34c0acc2b5efa0907295f88ee4; prompt=SQSに入る新規イベントを残して調査する。Lambdaは対象キューと別の経路の両方で起動され、別経路は維持したい。既に実行中の取り消しは不要で、SQSの保持期間は調査時間を十分に上; 正答=対象SQSのイベントソースマッピングだけを無効にする。; learning=SQSイベントソースマッピング単位の無効化 / 対象キューからの新規ポーリングを止め、同じ関数のほかの起動経路は維持できる。
- en: question SHA d2a431dda3ec7c04aa9138d4f5bc79e15cd65a34edfc2ed17533f46297dd5e1e; prompt=You need to retain new events arriving in SQS for investigation. Lambda is invoked through; 正答=Disable only the event source mapping for the target SQS queue.; learning=Disabling an SQS event source mapping at the mapping level / This stops new polling from the target queue while preserving the other invocation paths f
- de: question SHA ddb4b12eed1b78669f80c51b7ece5a213a6e624de0e862922f08266b114a55b9; prompt=Sie müssen neue Ereignisse, die in SQS eingehen, für die Untersuchung aufbewahren. Lambda ; 正答=Nur die Ereignisquellenzuordnung der Ziel-SQS-Warteschlange deaktivieren.; learning=Deaktivieren einer SQS-Ereignisquellenzuordnung auf Zuordnungsebene / Dadurch wird das neue Polling der Zielwarteschlange gestoppt, während die anderen Aufrufpf
- es: question SHA a6bb84b6332c5c20fc7e5fa8c3b7d1dba52c3ebbffa25879286c1d388e557259; prompt=Debe conservar los eventos nuevos que llegan a SQS para investigarlos. Lambda se invoca ta; 正答=Deshabilitar únicamente la asignación de origen de eventos de la cola SQS de destino.; learning=Deshabilitación de una asignación de origen de eventos de SQS en el ni / Esto detiene el nuevo sondeo de la cola de destino y mantiene las demás rutas de invocació
- fr: question SHA 2b7743570bf4e1f989846550cd9b7470754a444a5bee2e2c04f9620bc362240b; prompt=Vous devez conserver les nouveaux événements arrivant dans SQS pour les examiner. Lambda e; 正答=Désactiver uniquement le mappage de source d’événements de la file SQS cible.; learning=Désactivation d’un mappage de source d’événements SQS au niveau du map / Cela arrête les nouvelles interrogations de la file cible tout en conservant les autres vo
- it: question SHA 625ef0f2f80f454304623690e1e0c2cfb07e611996fdec92db509d59c363d8ef; prompt=È necessario conservare per l’indagine i nuovi eventi che arrivano in SQS. Lambda viene in; 正答=Disabilitare solo la mappatura dell’origine degli eventi della coda SQS di destinazione.; learning=Disabilitazione di una mappatura dell’origine degli eventi SQS a livel / In questo modo si interrompe il nuovo polling della coda di destinazione mantenendo gli al
- ko: question SHA e0996bf893fe93e61dcf3b280ef25a314e10fde2a000e6d2bc5fab85923a6f81; prompt=조사를 위해 SQS에 들어오는 새 이벤트를 보존해야 합니다. Lambda는 대상 큐와 다른 경로 모두에서 호출되며, 다른 경로는 유지해야 합니다. 이미 실행 중인; 正答=대상 SQS의 이벤트 소스 매핑만 비활성화합니다.; learning=SQS 이벤트 소스 매핑 단위의 비활성화 / 대상 큐에서의 새로운 폴링을 중지하면서 같은 함수의 다른 호출 경로는 유지할 수 있습니다.
- pt: question SHA b8f6fb8a6ff45d012996554779b140ce646308328a80712e6cf86218e12aec2b; prompt=Você precisa manter os novos eventos que chegam ao SQS para investigação. O Lambda é invoc; 正答=Desabilitar somente o mapeamento da fonte de eventos da fila SQS de destino.; learning=Desabilitação de um mapeamento da fonte de eventos do SQS no nível do  / Isso interrompe novas sondagens da fila de destino e mantém os outros caminhos de invocaçã
- zh-CN: question SHA 12663028264229dd980a431634ad3bf95e1f5fcdbe53b9222214869e04120c1f; prompt=需要保留进入 SQS 的新事件以便调查。Lambda 同时由目标队列和另一条路径触发，并且必须保持另一条路径运行。不需要取消已经在运行的执行，且 SQS 保留期足以覆盖调查时间。哪; 正答=仅禁用目标 SQS 队列的事件源映射。; learning=按事件源映射粒度禁用 SQS 事件源映射 / 这会停止从目标队列进行新的轮询，同时保持同一函数的其他触发路径运行。
- zh-TW: question SHA 5d2a60e52736c2371d7a5a9f936f8bc3ff3b09273c8df2b18a32c7734febd404; prompt=需要保留進入 SQS 的新事件以便調查。Lambda 同時由目標佇列和另一條路徑觸發，而且必須維持另一條路徑運作。不需要取消已在執行中的作業，且 SQS 保留期間足以涵蓋調查時間。; 正答=僅停用目標 SQS 佇列的事件來源映射。; learning=以事件來源映射為單位停用 SQS 事件來源映射 / 這會停止從目標佇列進行新的輪詢，同時維持相同函式的其他觸發路徑。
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

## scs-c03-d2-022
- revision: 1 / 正答: C
- AWS根拠: https://kubernetes.io/docs/reference/access-authn-authz/service-accounts-admin/ — bound Pod削除後、Kubernetes API token validationでbound tokenを無効とする。
- 誤答判断・条件変更: A/B/Dはnamespace全体、期限まで有効、EC2 profileでPod-bound token扱いを誤る。
- locale別実読境界:
- ja: question SHA 0c131856fa4ed6067480bd2c0683f784538e514cf5671b6cd3c98d8b30a4241d; prompt=EKSで事故対応中、調査対象のPodに期限付きの投影サービスアカウントトークンが発行されていた。対象はこのPodにバインドされたKubernetes API向けトークンである。証拠; 正答=バインド先のPodがなくなると、Kubernetes APIの検証でそのトークンが無効になる。; learning=Kubernetes APIが検証するPodバインドトークンの寿命 / トークンに紐付くオブジェクトの有効性も確認するため、同じサービスアカウントを使う他のPodとは区別される。
- en: question SHA a782e5767f7be75ff171bb63e55510275eb11ef6bb4b825ca5e6c2728d1c6d48; prompt=During incident response in EKS, a time-limited projected service account token was issued; 正答=Once the bound Pod no longer exists, Kubernetes API validation makes the token invalid.; learning=The lifetime of a Pod-bound token validated by the Kubernetes API / Because the validity of objects bound to the token is also checked, this token is distingu
- de: question SHA fe5affa7c342ea6f6f25980d7b3da551ef381e4370292db895198021f5b0d21c; prompt=Während der Incident Response in EKS war für den untersuchten Pod ein zeitlich begrenztes ; 正答=Sobald der gebundene Pod nicht mehr vorhanden ist, wird das Token durch die Validierung der Kubernet; learning=Lebensdauer eines von der Kubernetes-API validierten, an einen Pod geb / Auch die Gültigkeit der an das Token gebundenen Objekte wird geprüft. Daher unterscheidet
- es: question SHA 982d15b2b73f11f48196ab7294665b126b3b391d04b729fdfa92568210867eea; prompt=Durante la respuesta ante un incidente en EKS, se había emitido al Pod investigado un toke; 正答=Cuando el Pod vinculado deja de existir, la validación de la API de Kubernetes invalida el token.; learning=Duración de un token vinculado a un Pod y validado por la API de Kuber / También se comprueba la validez de los objetos vinculados al token, por lo que se distingu
- fr: question SHA f513aa210a25d434314892129b3a456f0b6ab8fc7d719aea570290b4d09d1308; prompt=Lors de la réponse à un incident dans EKS, un jeton de compte de service projeté et limité; 正答=Lorsque le Pod lié n’existe plus, la validation par l’API Kubernetes rend le jeton non valide.; learning=Durée de vie d’un jeton lié à un Pod et validé par l’API Kubernetes / La validité des objets liés au jeton est également vérifiée ; ce jeton est donc distinct d
- it: question SHA 04befa865f9ea997ab483ecb48c5ed0490046f75eea094ea233f0c46821b1af2; prompt=Durante la risposta a un incidente in EKS, al Pod esaminato era stato emesso un token proi; 正答=Quando il Pod associato non esiste più, la convalida dell’API Kubernetes rende il token non valido.; learning=Durata di un token associato a un Pod e convalidato dall’API Kubernete / Viene verificata anche la validità degli oggetti associati al token, quindi questo token è
- ko: question SHA 604685997d6400908dc0ff8abbb4f579d099eeabbe10d3ccddfe1222a4c2fec6; prompt=EKS에서 인시던트 대응 중 조사 대상 Pod에 유효 기간이 제한된 투영 서비스 계정 토큰이 발급되어 있었습니다. 이 토큰은 해당 Pod에 바인딩된 Kuberne; 正答=바인딩된 Pod가 없어지면 Kubernetes API의 검증을 통해 해당 토큰이 무효화됩니다.; learning=Kubernetes API가 검증하는 Pod 바인딩 토큰의 수명 / 토큰에 연결된 객체의 유효성도 확인하므로 같은 서비스 계정을 사용하는 다른 Pod의 토큰과는 구별됩니다.
- pt: question SHA 1fe6a3477a59c86da190adfad6313d6ddd07445628e71ba283f4ba7a7dcfbc68; prompt=Durante a resposta a um incidente no EKS, um token de conta de serviço projetado e com val; 正答=Quando o Pod vinculado deixa de existir, a validação da API do Kubernetes torna o token inválido.; learning=Vida útil de um token vinculado a um Pod e validado pela API do Kubern / A validade dos objetos vinculados ao token também é verificada, portanto esse token é dife
- zh-CN: question SHA 330e56aee67703fcd561666c598c308f6b711ffbd605505ed7068c7ee76dead8; prompt=在 EKS 事故响应期间，正在调查的 Pod 曾获得一个有时限的投影服务账户令牌。该令牌是绑定到此 Pod 的 Kubernetes API 令牌。证据已经保全，并且已获准删除该 ; 正答=绑定的 Pod 不再存在后，Kubernetes API 的验证会使该令牌失效。; learning=由 Kubernetes API 验证的 Pod 绑定令牌的生命周期 / 系统还会检查令牌所绑定对象的有效性，因此它与同一服务账户供其他 Pod 使用的令牌不同。
- zh-TW: question SHA 1227a7988e14f84da06e649b3b20719498ddcd898f79b44908700ba2a3eafcc2; prompt=在 EKS 事故回應期間，正在調查的 Pod 曾取得一個有期限的投影服務帳戶權杖。這是繫結至此 Pod 的 Kubernetes API 權杖。證據已完成保全，並且已獲准刪除該 P; 正答=繫結的 Pod 不再存在後，Kubernetes API 的驗證會使該權杖失效。; learning=由 Kubernetes API 驗證的 Pod 繫結權杖生命週期 / 系統也會檢查權杖所繫結物件的有效性，因此它與同一服務帳戶供其他 Pod 使用的權杖不同。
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

## scs-c03-d2-023
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/config/latest/APIReference/API_PutRemediationConfigurations.html — remediation前に現在resource configを再取得し条件成立時だけ変更する。
- 誤答判断・条件変更: A/C/Dは旧評価・retry増加・広権限で最新状態を確認せず変更する。
- locale別実読境界:
- ja: question SHA a94ac904885df9a7f05edc8a06cbd4cc4aec93e47f7e04954e60966c566ce16b; prompt=AWS Configの自動修復が、以前の非準拠評価で業務リソースを隔離した。実行時点では担当者がその設定を既に直していた。自動修復の仕組みは維持し、次回から最新の状態で非準拠の場合; 正答=修復アクションの前に現在のリソース設定を読み直し、条件を満たす場合だけ変更する。; learning=自動修復の評価スナップショットと実行前の現在状態確認 / 古い準拠サマリーに基づいて起動しても、現在の設定が正常なら変更せず終了できる。
- en: question SHA 28852de5139bb15605e88849e548aa8d1817963aca53efb4ec5d624eb9583e2e; prompt=AWS Config automatic remediation isolated a business resource based on a previous noncompl; 正答=Read the current resource configuration again before the remediation action and make the change only; learning=The evaluation snapshot used by automatic remediation and checking the / Even when remediation is triggered by an old compliance summary, it can exit without makin
- de: question SHA 1573f955d4d7618119b154bdc1c2920e6573dcdb4307f5030a1274a58e5a1591; prompt=Die automatische Behebung durch AWS Config hat eine Geschäftsressource aufgrund einer früh; 正答=Die aktuelle Ressourcenkonfiguration vor der Behebungsaktion erneut auslesen und die Änderung nur vo; learning=Der von der automatischen Behebung verwendete Bewertungs-Snapshot und  / Selbst wenn die Behebung aufgrund einer alten Konformitätszusammenfassung gestartet wird,
- es: question SHA 10e7bda0c130525bbd6ad5f10db224ac1830becb91e77c6982dd40e45c1c932d; prompt=La corrección automática de AWS Config aisló un recurso empresarial basándose en una evalu; 正答=Volver a leer la configuración actual del recurso antes de la acción de corrección y realizar el cam; learning=La instantánea de evaluación utilizada por la corrección automática y  / Aunque la corrección se inicie a partir de un resumen antiguo de conformidad, puede finali
- fr: question SHA 606963d1c13e5d831c869bd663c2b7b3e52c055ae5c28b1c61c7d725014e3cb9; prompt=La remédiation automatique d’AWS Config a isolé une ressource métier sur la base d’une éva; 正答=Relire la configuration actuelle de la ressource avant l’action de remédiation et n’effectuer la mod; learning=L’instantané d’évaluation utilisé par la remédiation automatique et la / Même si la remédiation est déclenchée à partir d’un ancien résumé de conformité, elle peut
- it: question SHA d3cd4c6481e6a76746f0c4c070252f3eee4cdf2edfbcebedd27312634f04ab6f; prompt=La remediation automatica di AWS Config ha isolato una risorsa aziendale sulla base di una; 正答=Rileggere la configurazione attuale della risorsa prima dell’azione di remediation e apportare la mo; learning=Lo snapshot di valutazione utilizzato dalla remediation automatica e i / Anche se la remediation viene avviata sulla base di un vecchio riepilogo di conformità, pu
- ko: question SHA 67fe9daab694e5eee66b26a8133283b2d03a71dbe8026a0e65a9c7e89a825818; prompt=AWS Config 자동 수정이 이전의 규정 미준수 평가에 따라 업무 리소스를 격리했다. 자동 수정이 실행될 당시 담당자는 이미 해당 설정을 수정한 상태였다. 자; 正答=수정 작업 전에 현재 리소스 구성을 다시 읽고 조건을 충족하는 경우에만 변경한다.; learning=자동 수정의 평가 스냅샷과 실행 직전 현재 상태 확인 / 오래된 규정 준수 요약에 따라 수정이 시작되더라도 현재 구성이 정상이라면 변경하지 않고 종료할 수 있다.
- pt: question SHA f7d36381be85e43b0356d1292ade38a94fb1d357db7ebadd82f87cec06d4c70f; prompt=A remediação automática do AWS Config isolou um recurso de negócios com base em uma avalia; 正答=Ler novamente a configuração atual do recurso antes da ação de remediação e fazer a alteração soment; learning=O snapshot de avaliação usado pela remediação automática e a verificaç / Mesmo que a remediação seja iniciada com base em um resumo antigo de conformidade, ela pod
- zh-CN: question SHA 7b4009dc278a70473b39528319d1b33b749affb5044f5ef0c74ac6a16075b0cc; prompt=AWS Config 自动修复根据之前的不合规评估隔离了一个业务资源。自动修复执行时，负责人员已经修正了该配置。保留自动修复机制，但从下一次开始，仅当根据最新状态资源仍不合规时才进; 正答=在修复操作之前重新读取当前资源配置，并且仅在满足条件时进行更改。; learning=自动修复使用的评估快照与执行前对当前状态的确认 / 即使修复根据旧的不合规摘要启动，只要当前配置已经正常，就可以不作更改而结束。
- zh-TW: question SHA 48fd8f3361b35358d16adb1fd3e7a7811a0f85a9d067612f50518511fa2556d9; prompt=AWS Config 自動修復根據先前的不合規評估隔離了一項業務資源。自動修復執行時，負責人員已經修正了該設定。保留自動修復機制，但從下一次開始，只有在根據最新狀態資源仍不合規時才; 正答=在修復動作之前重新讀取目前的資源設定，只有在符合條件時才進行變更。; learning=自動修復所使用的評估快照與執行前對目前狀態的確認 / 即使修復根據舊的不合規摘要啟動，只要目前設定已經正常，就可以不進行變更而結束。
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
