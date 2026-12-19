# SCS-C03 practice/d6 次回10問 gate草案（2026-12-16）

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

## scs-c03-practice-02
- revision: 3 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_condition-keys.html — aws:PrincipalOrgIDで組織所属主体を動的に条件化する。
- 誤答判断・条件変更: B/C/Dはresource側組織、OU列挙、管理account限定で追加離脱や階層変化に弱い。
- locale別実読境界:
- ja: question SHA c0dfb700e72af6914de7e9734b56674ef2984b9bbad49e16c087254356dbf232; prompt=組織が管理するS3データ交換バケットで、読み取りは当該組織に属するIAM主体だけに認める。アカウントは頻繁に追加・離脱する。組織階層も変わるため、ポリシーにアカウント一覧やOUパス; 正答=aws:PrincipalOrgIDに対象の組織IDを指定する。; learning=aws:PrincipalOrgIDによる呼び出し主体の組織の確認 / 呼び出しの主体が所属するOrganizationsのIDを評価でき、アカウントの追加や離脱に追従する。
- en: question SHA d3539362c98ccfdca8627453aaeb0fa67947153a233fbbc5947c509c9459b19e; prompt=In an S3 data-exchange bucket managed by an organization, allow reads only for IAM princip; 正答=Specify the target organization ID in aws:PrincipalOrgID.; learning=Checking the calling principal's organization with aws:PrincipalOrgID. / This evaluates the Organizations ID of the calling principal and follows account additions
- de: question SHA be3aa637e141fc3b62c4f58971e1d3b782b65eb9c161f2b21b334ce63a078421; prompt=In einem von einer Organisation verwalteten S3-Datenaustausch-Bucket sollen nur IAM-Princi; 正答=Geben Sie die ID der Zielorganisation in aws:PrincipalOrgID an.; learning=Die Organisation des aufrufenden Principals mit aws:PrincipalOrgID prü / Damit wird die Organizations-ID des aufrufenden Principals ausgewertet und die Bedingung f
- es: question SHA 45f1453a3c4c1f643304ce99c189ba1c20c2d9ab4e8c85880b7655bd3b7355ad; prompt=En un bucket de intercambio de datos de S3 administrado por una organización, permita lect; 正答=Especifique el ID de la organización de destino en aws:PrincipalOrgID.; learning=Comprobar la organización del principal que llama con aws:PrincipalOrg / Esto evalúa el ID de Organizations al que pertenece el principal que llama y se adapta a l
- fr: question SHA 4da9abdcb252f9cb9b49744bd26a406b8c295a2d67ef15c5903163dd234e57ed; prompt=Dans un compartiment d’échange de données S3 géré par une organisation, autorisez la lectu; 正答=Indiquer l’ID de l’organisation cible dans aws:PrincipalOrgID.; learning=Vérifier l’organisation du principal appelant avec aws:PrincipalOrgID. / Cette clé évalue l’ID Organizations auquel appartient le principal appelant et s’adapte à
- it: question SHA 20fe7c2c4915f9f10921310d801ddf41d358f33ef098b59f8d9a62c856a830e8; prompt=In un bucket S3 di scambio dati gestito da un’organizzazione, consenti la lettura solo ai ; 正答=Specifica l’ID dell’organizzazione di destinazione in aws:PrincipalOrgID.; learning=Verificare l’organizzazione del principal chiamante con aws:PrincipalO / Questa chiave valuta l’ID Organizations a cui appartiene il principal chiamante e segue l’
- ko: question SHA 5f86eb2ebd7e1e01193c7b8f56ea5216f7e468afbcec8aed55aee146f60c2e24; prompt=조직이 관리하는 S3 데이터 교환 버킷에서 해당 조직에 속한 IAM 보안 주체만 읽기를 허용합니다. 계정은 자주 추가되고 나갑니다. 조직 계층도 바뀌므로 정책에 ; 正答=aws:PrincipalOrgID에 대상 조직 ID를 지정합니다.; learning=aws:PrincipalOrgID로 호출 보안 주체의 조직 소속 확인. / 호출 보안 주체가 속한 Organizations ID를 평가하므로 계정의 추가와 이탈을 반영합니다.
- pt: question SHA 616195a659d9ae277c861cda2b176533f359988986e2c5c7fbd029a5258586dc; prompt=Em um bucket de intercâmbio de dados do S3 gerenciado por uma organização, permita leitura; 正答=Especifique o ID da organização de destino em aws:PrincipalOrgID.; learning=Verificar a organização da entidade principal que chama usando aws:Pri / Isso avalia o ID da Organizations à qual pertence a entidade principal que chama e acompan
- zh-CN: question SHA 98cff4ebaf1cd12d7dbc589523bdb2500339cd2eba563561f5a60fabeb7c1fe4; prompt=在由组织管理的 S3 数据交换存储桶中，仅允许属于该组织的 IAM 主体读取数据。账户经常加入和退出。组织层级也会变化，因此不要在策略中硬编码账户列表或 OU 路径，而应检查主体所; 正答=在 aws:PrincipalOrgID 中指定目标组织 ID。; learning=使用 aws:PrincipalOrgID 检查调用主体所属的组织。 / 该键可评估调用主体所属的 Organizations ID，并随账户加入或退出而自动适用。
- zh-TW: question SHA f28a81551c945c9acab807de200b000163ce730b4591b8ea5c24a0d43b7f358e; prompt=在由組織管理的 S3 資料交換儲存貯體中，只允許屬於該組織的 IAM 主體讀取資料。帳戶經常加入和離開。由於組織階層也會變動，不要在政策中寫死帳戶清單或 OU 路徑，而應檢查主體所; 正答=在 aws:PrincipalOrgID 中指定目標組織 ID。; learning=使用 aws:PrincipalOrgID 檢查呼叫主體所屬的組織。 / 此鍵可評估呼叫主體所屬的 Organizations ID，並隨帳戶加入或離開而自動適用。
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

## scs-c03-practice-04
- revision: 3 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-findings.html — 組織を信頼ゾーンとする外部アクセスアナライザーは、実際のアクセス履歴がなくても組織外へのアクセスを許可するポリシーを検出する。未使用アクセスの分析は別のアナライザーで行う。
- 誤答判断・条件変更: Bはunused access analyzer、Cは組織内も外部扱い、Dは実アクセス履歴だけでpolicy潜在許可を検出できない。
- locale別実読境界:
- ja: question SHA a951a26d6c6b583b86b99707b0d5503e6961ec47b7fea6842203450a0ee47d86; prompt=共有サービスの監査では、S3バケットのポリシーが組織外のIAM主体に読み取りを許し得るかを調べる。過去に読み取りが発生していない場合も検出し、同じ組織内のアカウントへの許可は調査対; 正答=組織を信頼ゾーンとするIAM Access Analyzerの外部アクセスアナライザーを、対象リージョンで使用する。; learning=組織を信頼ゾーンにしたIAM Access Analyzerの外部アクセス評価 / 対象のポリシーによって組織外のどの主体がアクセス可能かを評価し、実際のアクセスを必要としない。
- en: question SHA a562f11e0e31811880c53671d071a6e25227da6d336ef76663364d7aff59c5f3; prompt=During an audit of shared services, you need to determine whether S3 bucket policies could; 正答=Use an IAM Access Analyzer external access analyzer with the organization as its zone of trust in th; learning=External access analysis in IAM Access Analyzer with the organization  / It evaluates which principals outside the organization could access resources under the po
- de: question SHA 6ff3d148b33ddb6ecb7ba09f6216e5a8f5a70c892cdb1664f02bb2c05697a5ff; prompt=Bei der Prüfung gemeinsam genutzter Services soll festgestellt werden, ob S3-Bucket-Richtl; 正答=Verwenden Sie in der betreffenden Region einen externen Zugriffsanalysator von IAM Access Analyzer u; learning=Externe Zugriffsanalyse in IAM Access Analyzer mit der Organisation al / Er wertet anhand der Richtlinien aus, welche Principals außerhalb der Organisation auf Res
- es: question SHA 1aee64859c56c035b6c8f73327025e1e9cae9315a7644f7f5526e6ad73fa4e85; prompt=Durante una auditoría de servicios compartidos, hay que determinar si las políticas de los; 正答=Usar un analizador de acceso externo de IAM Access Analyzer con la organización como zona de confian; learning=Análisis de acceso externo de IAM Access Analyzer con la organización  / Evalúa, a partir de las políticas, qué entidades principales ajenas a la organización podr
- fr: question SHA ef86258a7083764c271b5c66bc808ffa609abb0705083d79e4781dc38bc2b55c; prompt=Lors de l’audit des services partagés, il faut déterminer si les politiques des buckets S3; 正答=Utiliser un analyseur d’accès externe IAM Access Analyzer avec l’organisation comme zone de confianc; learning=Analyse des accès externes d’IAM Access Analyzer avec l’organisation c / Il évalue, à partir des politiques, quels principaux extérieurs à l’organisation pourraien
- it: question SHA d40faeedba8cbea5667b704c00c0b92f765133fc39de4f1cfefbbbeffd5fd09b; prompt=Durante un audit dei servizi condivisi, occorre verificare se le policy dei bucket S3 poss; 正答=Usare un analizzatore degli accessi esterni di IAM Access Analyzer con l’organizzazione come zona di; learning=Analisi degli accessi esterni di IAM Access Analyzer con l’organizzazi / Valuta in base alle policy quali principal esterni all’organizzazione potrebbero accedere
- ko: question SHA 099db09d36a0c75de3fd117b06a9e2b646ad58f15b49d14a947ea6be207e3275; prompt=공유 서비스 감사에서 S3 버킷 정책이 조직 외부 IAM 주체의 읽기를 허용할 수 있는지 확인해야 합니다. 실제 읽기가 발생하지 않은 경우에도 이를 탐지하고, 같; 正答=관련 리전에서 조직을 신뢰 영역으로 설정한 IAM Access Analyzer 외부 액세스 분석기를 사용합니다.; learning=조직을 신뢰 영역으로 설정한 IAM Access Analyzer 외부 액세스 분석 / 실제 액세스가 없어도 정책에 따라 조직 외부의 어떤 주체가 리소스에 접근할 수 있는지 평가합니다.
- pt: question SHA 556807cdd0d1027292bbe994786becb97382ffbc227478abcb03847116246d32; prompt=Durante uma auditoria de serviços compartilhados, é preciso verificar se as políticas de b; 正答=Use um analisador de acesso externo do IAM Access Analyzer com a organização como zona de confiança ; learning=Análise de acesso externo do IAM Access Analyzer com a organização com / Ele avalia quais entidades principais fora da organização poderiam acessar recursos segund
- zh-CN: question SHA ca559ed8686493b2ecd49117ea65076d20560985746d955289b8549ea2bec5d5; prompt=在审计共享服务时，需要检查 S3 存储桶策略是否可能允许组织外的 IAM 主体读取数据。即使尚未发生读取，也要检测到这类权限；同一组织内账户获得的权限不属于检查范围。应使用什么？; 正答=在相关区域使用 IAM Access Analyzer 外部访问分析器，并将组织设为信任区。; learning=将组织设为信任区的 IAM Access Analyzer 外部访问分析 / 它会根据策略评估组织外的哪些主体可能访问资源，无需实际发生访问。
- zh-TW: question SHA 054674c7bfd7d02ca52feb5993dc9e5a0215aaaff06f4f01e6d68cd4b78f7d36; prompt=稽核共用服務時，需要檢查 S3 儲存貯體政策是否可能允許組織外的 IAM 主體讀取資料。即使尚未發生讀取，也要偵測到這類權限；同一組織內帳戶獲得的權限不屬於檢查範圍。應使用什麼？; 正答=在相關區域使用 IAM Access Analyzer 外部存取分析器，並將組織設為信任區域。; learning=將組織設為信任區域的 IAM Access Analyzer 外部存取分析 / 它會依據政策評估組織外的哪些主體可能存取資源，無須實際發生存取。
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

## scs-c03-practice-07
- revision: 2 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_third-party.html — 第三者principalに固有ExternalIdを要求し顧客契約を区別する。
- 誤答判断・条件変更: B/Dはrole名・session期間で契約を識別せず、Cは共通ExternalIdで混同する。
- locale別実読境界:
- ja: question SHA 6fbf0decd7c8799c9b3a87ddd2820bda6580cf25533ec6a51bc4b191c97521a3; prompt=同じSaaSのAWSプリンシパルが複数顧客の監査ロールを引き受ける。自社は事業者が認識している自社用の契約に対応する引き受けだけを許可したい。事業者のAWSアカウントIDだけでは顧; 正答=事業者のプリンシパルに限定し、事業者が割り当てた自社固有のsts:ExternalIdを信頼で要求する。; learning=共有された委任先と顧客ごとのExternalId / 信頼する事業者の要求でも、自社に対応する識別子を持つ引き受けだけに範囲を絞れる。
- en: question SHA a7d2f68bfedbc817b061fa076468b70837d310e004b45f6c5673e0608a4bfd3d; prompt=The AWS principal for a SaaS provider assumes audit roles for multiple customers. Your org; 正答=Restrict the trusted principal to the provider and require your organization’s unique sts:ExternalId; learning=A shared delegate and customer-specific ExternalId / Even when the trusted provider makes the request, this limits role assumptions to those ca
- de: question SHA c94673e73310be6a1016256cb3cb483a22fecff8e8286ca9a71311427beb3dc4; prompt=Der AWS Principal desselben SaaS-Anbieters übernimmt Auditrollen für mehrere Kunden. Ihre ; 正答=Beschränken Sie den vertrauenswürdigen Principal auf den Anbieter und verlangen Sie in der Vertrauen; learning=Ein gemeinsam genutzter Beauftragter und eine kundenspezifische Extern / Auch wenn die Anfrage vom vertrauenswürdigen Anbieter kommt, werden so Rollenübernahmen au
- es: question SHA 152e8b8ed82dc597eb1fe0dad1b2b81e083e65310c1e7a77deb2c68081e2eb4a; prompt=La entidad principal de AWS de un mismo proveedor de SaaS asume roles de auditoría para va; 正答=Restringir la entidad principal de confianza al proveedor y exigir en la política de confianza el st; learning=Un delegado compartido y un ExternalId específico para cada cliente / Aunque la solicitud proceda del proveedor de confianza, esto limita las asunciones del rol
- fr: question SHA 0287a7b880402d25c601576af7f3add79c99725ae9c4f96198d83340f91fa750; prompt=Le principal AWS d’un même fournisseur SaaS assume des rôles d’audit pour plusieurs client; 正答=Limiter le principal de confiance au fournisseur et exiger, dans la politique de confiance, le sts:E; learning=Un délégataire partagé et un ExternalId propre à chaque client / Même lorsque la demande provient du fournisseur de confiance, cela limite les prises de rô
- it: question SHA 16a27b4aabec12ecf5d470deb8cca38b7dce10f1cac0ebbc87a7784b33af0f7b; prompt=Il principal AWS dello stesso fornitore SaaS assume ruoli di audit per più clienti. L’orga; 正答=Limitare il principal attendibile al fornitore e richiedere nella policy di attendibilità l’sts:Exte; learning=Un delegato condiviso e un ExternalId specifico per cliente / Anche se la richiesta proviene dal fornitore attendibile, questo limita le assunzioni del
- ko: question SHA b69f7b00b6bd158e25dcb681218d5be012a27f1f4d21a734d48a57edcffb7fc0; prompt=동일한 SaaS 제공업체의 AWS 보안 주체가 여러 고객의 감사 역할을 수임합니다. 조직은 제공업체가 인식하는 자사 계약에 해당하는 역할 수임만 허용하려고 합니다; 正答=신뢰할 보안 주체를 제공업체로 제한하고, 신뢰 정책에서 제공업체가 조직에 할당한 고유한 sts:ExternalId를 요구합니다.; learning=공유 위임자와 고객별 ExternalId / 신뢰하는 제공업체의 요청이라도 조직에 해당하는 식별자가 포함된 역할 수임만 허용하도록 범위를 좁힐 수 있습니다.
- pt: question SHA fe137092264608e79e11b738f2b1121c64cc98e76a0f5668041dee1a2d06cc0a; prompt=A entidade principal da AWS de um mesmo provedor de SaaS assume funções de auditoria para ; 正答=Restringir a entidade principal confiável ao provedor e exigir, na política de confiança, o sts:Exte; learning=Um delegado compartilhado e um ExternalId específico por cliente / Mesmo quando a solicitação vem do provedor confiável, isso restringe as assunções da funçã
- zh-CN: question SHA 020a532a28f192840f6f60babb6992ee93f9265ca3063f0217625e15798f274e; prompt=同一 SaaS 提供商的 AWS 主体会为多个客户代入审计角色。本组织只希望允许与提供商所识别的本组织合同对应的角色代入。仅凭提供商的 AWS 账户 ID 无法区分客户。应采用哪种; 正答=将受信任主体限制为该提供商，并在信任策略中要求提供商分配给本组织的唯一 sts:ExternalId。; learning=共享的委托方与客户专属 ExternalId / 即使请求来自受信任的提供商，也可以将角色代入限定为携带与本组织对应标识符的请求。
- zh-TW: question SHA 296c754b8b63e11ac8801379363c0f6f34eda3b85848c01473f1f6117338146b; prompt=同一個 SaaS 提供者的 AWS 主體會為多個客戶擔任稽核角色。本組織只希望允許與提供者所識別的本組織契約相對應的擔任角色作業。僅憑提供者的 AWS 帳戶 ID 無法區分客戶。應; 正答=將受信任主體限制為該提供者，並在信任政策中要求提供者指派給本組織的唯一 sts:ExternalId。; learning=共用的委託方與客戶專屬 ExternalId / 即使請求來自受信任的提供者，也能將擔任角色的作業限定為帶有本組織對應識別碼的請求。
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

## scs-c03-practice-01
- revision: 3 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html — KMS key policyとBのrole identity policy双方でkms:Decryptを許可する。
- 誤答判断・条件変更: AはS3権限重複、BはDescribeKey、Cは既存暗号文を移行せず要件不成立。
- locale別実読境界:
- ja: question SHA 9fcc34724d2083e32759400fae80f6ea178a91dd52f50244e93241c8b1afe987; prompt=アカウントAのS3バケットに、Aの顧客管理KMSキーで暗号化した会計記録がある。アカウントBの取込ロールは対象プレフィックスのs3:GetObjectを双方から許可済みだが、KMS; 正答=AのKMSキーポリシーでBの取込ロールに復号を許可し、Bの取込ロールにも対象キーへのkms:Decryptを許可する。; learning=クロスアカウントの復号には鍵側とIAM側の許可が必要になる / クロスアカウントでは鍵の所有側の許可に加えて、呼び出し元のIAMで該当キーの使用が許可される必要がある。
- en: question SHA 303f5eb66b890571890e30f863c09c7222f28d24bbaeb7ce53299b6ef12868bd; prompt=An S3 bucket in account A contains accounting records encrypted with A's customer managed ; 正答=Allow B's ingestion role to decrypt in A's KMS key policy, and allow kms:Decrypt for the target key ; learning=Cross-account decryption requires permission on both the key and IAM s / For cross-account access, the key-owning account must allow the use, and the caller's IAM
- de: question SHA 068443376531fe9e009d798eb6fd433a319760cb164d0f14b0b97ffa1463eeb3; prompt=Ein S3-Bucket in Konto A enthält Buchhaltungsunterlagen, die mit dem von A verwalteten KMS; 正答=Erlauben Sie in der KMS-Schlüsselrichtlinie von A der Aufnahmerolle von B das Entschlüsseln und erla; learning=Für kontoübergreifende Entschlüsselung sind Berechtigungen sowohl für  / Bei kontoübergreifendem Zugriff muss das Konto, dem der Schlüssel gehört, dessen Verwendun
- es: question SHA 2bfc6c2aafa6edb78df41a6ef0b580b20d7c658a0efcc337ddc36f2644cd2349; prompt=Un bucket de S3 de la cuenta A contiene registros contables cifrados con la clave de KMS a; 正答=En la política de claves de KMS de A, permita que el rol de ingesta de B descifre y, en el rol de in; learning=El descifrado entre cuentas requiere permisos tanto en la clave como e / En el acceso entre cuentas, la cuenta propietaria de la clave debe permitir su uso y la po
- fr: question SHA 007c4d169ea27c741048405539845c113818d2356280996741bce8ef2bc5feaf; prompt=Un compartiment S3 du compte A contient des documents comptables chiffrés avec la clé KMS ; 正答=Dans la politique de clé KMS de A, autorisez le rôle d’ingestion de B à déchiffrer et, dans le rôle ; learning=Le déchiffrement intercomptes requiert des autorisations à la fois sur / Pour un accès intercomptes, le compte propriétaire de la clé doit en autoriser l’utilisati
- it: question SHA 0111727f8b7cc882f17b5648d6641059a6695efaecd86715a46b9d835d134806; prompt=Un bucket S3 dell’account A contiene registrazioni contabili crittografate con la chiave K; 正答=Nella policy della chiave KMS di A, consenti al ruolo di acquisizione di B di decrittografare e, nel; learning=La decrittografia tra account richiede autorizzazioni sia sulla chiave / Per l’accesso tra account, l’account proprietario della chiave deve consentirne l’uso e la
- ko: question SHA 6ac7b94d701c1e5220cc8791abe67464a0b36f2a62815700bdfb48a0dff4597e; prompt=계정 A의 S3 버킷에 A의 고객 관리형 KMS 키로 암호화한 회계 기록이 있습니다. 계정 B의 수집 역할은 두 계정 모두에서 대상 접두사의 s3:GetObjec; 正答=A의 KMS 키 정책에서 B의 수집 역할에 복호화를 허용하고 B의 수집 역할에도 대상 키에 대한 kms:Decrypt를 허용합니다.; learning=교차 계정 복호화에는 키 정책과 IAM 정책 양쪽의 권한이 필요합니다. / 교차 계정 액세스에서는 키 소유 계정이 사용을 허용해야 하며 호출자의 IAM 정책도 해당 키 사용을 허용해야 합니다.
- pt: question SHA 601b7b05d46a7a4dc2117a3313e8a3a1140067a496356bfefe1f87763d5479bd; prompt=Um bucket do S3 na conta A contém registros contábeis criptografados com a chave KMS geren; 正答=Na política de chaves KMS de A, permita que a função de ingestão de B descriptografe; na função de i; learning=A descriptografia entre contas exige permissões tanto na chave quanto  / No acesso entre contas, a conta proprietária da chave precisa permitir seu uso, e a políti
- zh-CN: question SHA d649dd7a44caf132c6407ea5f1acbe7d3f74e1ea038a23c3df963ce674216c98; prompt=账户 A 的 S3 存储桶中有使用 A 的客户管理型 KMS 密钥加密的会计记录。账户 B 的导入角色已获 A 和 B 双方允许，可对目标前缀执行 s3:GetObject，但因 ; 正答=在 A 的 KMS 密钥策略中允许 B 的导入角色解密，并在 B 的导入角色中允许对目标密钥执行 kms:Decrypt。; learning=跨账户解密需要密钥策略和 IAM 策略两侧的权限 / 跨账户访问时，密钥所属账户必须允许使用该密钥，调用方的 IAM 策略也必须允许使用该密钥。
- zh-TW: question SHA bb11887f35b737d98383d3ba78f8110a746011dc8474d78ef2ed530bd0bd83d8; prompt=帳戶 A 的 S3 儲存貯體中有使用 A 的客戶管理 KMS 金鑰加密的會計記錄。帳戶 B 的擷取角色已獲 A、B 雙方允許，可對目標字首執行 s3:GetObject，但因 KM; 正答=在 A 的 KMS 金鑰政策中允許 B 的擷取角色解密，並在 B 的擷取角色中允許對目標金鑰執行 kms:Decrypt。; learning=跨帳戶解密需要金鑰政策與 IAM 政策兩端的權限 / 跨帳戶存取時，金鑰擁有帳戶必須允許使用金鑰，而呼叫端的 IAM 政策也必須允許使用該金鑰。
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

## scs-c03-practice-05
- revision: 3 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock.html#object-lock-overview — Object Lock compliance modeでversionに7年retentionを設定し管理者でも短縮/削除不可。
- 誤答判断・条件変更: Aはlegal hold解除可能、Cはgovernance bypass、DはMFA Deleteで保持不能。
- locale別実読境界:
- ja: question SHA 44e753403fa988a3eeee8c9e1b9968f5fe87d773c6ae69545bfb00f9e3e26d06; prompt=監査証跡を格納するS3バケットはバージョニング有効である。対象オブジェクトの各バージョンを作成時から7年間保持し、管理者の誤操作でも削除や短縮ができない必要がある。バケット以外の保; 正答=Object Lockのコンプライアンスモードを使い、対象バージョンに7年間の保持を設定する。; learning=S3 Object Lockのコンプライアンスモードによるコミット済みの保持 / 保持期間中は高い管理権限でも、その版の削除や設定した期間の短縮はできない。
- en: question SHA 03438312285e6c2e8093a5d47359268b3195bbd7064dbabfb85bcf3dc343e661; prompt=An S3 bucket used to store audit trails has versioning enabled. Each version of the target; 正答=Use S3 Object Lock in compliance mode and configure a seven-year retention period for the target ver; learning=Committed retention using S3 Object Lock compliance mode / During the retention period, even a user with high-level administrative privileges cannot
- de: question SHA 308609e52e5c90ba8e21ca061f4a82afb96805a64d8a9523577b8af7d697c302; prompt=Ein S3-Bucket zum Speichern von Prüfpfaden hat die Versionierung aktiviert. Jede Version d; 正答=Verwenden Sie S3 Object Lock im Compliance-Modus und konfigurieren Sie für die Zielversionen eine Au; learning=Verbindliche Aufbewahrung mit dem Compliance-Modus von S3 Object Lock / Während der Aufbewahrungsfrist kann auch ein Benutzer mit hohen Administratorberechtigunge
- es: question SHA 13637d572ae74247e4ed4883fcce19b0a9d32f2844ad141da8ceac8c6fa45a69; prompt=Un bucket de S3 utilizado para almacenar registros de auditoría tiene habilitado el contro; 正答=Use S3 Object Lock en modo de cumplimiento y configure una retención de siete años para las versione; learning=Retención comprometida mediante el modo de cumplimiento de S3 Object L / Durante el período de retención, ni siquiera un usuario con privilegios administrativos el
- fr: question SHA 7de1afd2f514dfa3b6a8ecfb7714ab566aecf94850ab86dfe9eeb13a400c6031; prompt=Un compartiment S3 utilisé pour stocker des traces d’audit a la gestion des versions activ; 正答=Utiliser S3 Object Lock en mode conformité et configurer une conservation de sept ans pour les versi; learning=Conservation engagée avec le mode conformité de S3 Object Lock / Pendant la période de conservation, même un utilisateur disposant de privilèges administra
- it: question SHA 6191de87a64416d6d255ba86fd0835099a3c713bac2dd02502658db7cc54dcd4; prompt=Un bucket S3 usato per archiviare le tracce di audit ha il versioning attivato. Ogni versi; 正答=Usa S3 Object Lock in modalità compliance e configura una conservazione di sette anni per le version; learning=Conservazione vincolante mediante la modalità compliance di S3 Object  / Durante il periodo di conservazione, neppure un utente con privilegi amministrativi elevat
- ko: question SHA a21cd4c31fabfceb1a954badb8bc27ced06c37b998506e38132390f880d767b1; prompt=감사 추적 데이터를 저장하는 S3 버킷에서 버전 관리가 활성화되어 있다. 대상 객체의 각 버전은 생성 시점부터 7년 동안 보존되어야 하며, 관리자의 실수로도 삭제; 正答=S3 Object Lock의 규정 준수 모드를 사용하고 대상 버전에 7년의 보존 기간을 설정한다.; learning=S3 Object Lock 규정 준수 모드를 사용한 확정적 보존 / 보존 기간 동안에는 높은 수준의 관리자 권한이 있어도 해당 버전을 삭제하거나 설정된 보존 기간을 단축할 수 없다.
- pt: question SHA 1fb6313b343953b04225b9b00477e2d3d4a329bdccb439f86803b7bfc55b20f4; prompt=Um bucket do S3 usado para armazenar trilhas de auditoria tem o versionamento habilitado. ; 正答=Use o S3 Object Lock no modo de conformidade e configure uma retenção de sete anos para as versões-a; learning=Retenção comprometida usando o modo de conformidade do S3 Object Lock / Durante o período de retenção, mesmo um usuário com privilégios administrativos elevados n
- zh-CN: question SHA 1c323c011cf6f26ba462c95f4d0ffc3c837a3b947bd39bafb38677f4391b0901; prompt=用于存储审计跟踪记录的 S3 存储桶已启用版本控制。必须从创建时起保留目标对象的每个版本 7 年，即使管理员误操作也不能删除版本或缩短保留期。除该存储桶外不能使用其他存储位置。应如; 正答=使用 S3 Object Lock 的合规模式，为目标版本配置 7 年的保留期。; learning=使用 S3 Object Lock 合规模式实现已提交的保留 / 在保留期内，即使拥有高权限的管理员也不能删除该版本或缩短已配置的保留期。
- zh-TW: question SHA 9694e72669e6ec5f9e6184a3d06b1eba9b70519dc4ff7445e6a9067ee250b849; prompt=用於儲存稽核追蹤記錄的 S3 儲存貯體已啟用版本控制。必須從建立時起保留目標物件的每個版本 7 年，即使管理員誤操作也不能刪除版本或縮短保留期間。除了該儲存貯體之外，不能使用其他儲; 正答=使用 S3 Object Lock 的合規模式，為目標版本設定 7 年的保留期間。; learning=使用 S3 Object Lock 合規模式實作已提交的保留 / 在保留期間內，即使具有高權限的管理員也不能刪除該版本或縮短已設定的保留期間。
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

## scs-c03-practice-08
- revision: 2 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/kms/latest/developerguide/conditions-kms.html — kms:ViaServiceを東京S3に限定してS3代行復号だけ許可する。
- 誤答判断・条件変更: Aはregionだけ、BはKMS無条件Decrypt、DはTLSだけでS3経由を限定しない。
- locale別実読境界:
- ja: question SHA 4f7038ff49d1826e00c5d5a1472757c8b9b584fb0cf87efa2853b1e24f2c1250; prompt=レポート取得用ロールは、東京リージョンのS3で顧客管理KMSキーによって暗号化したファイルを読む。必要なS3のGetObjectは許可済みである。同じキーへの許可を見直し、読み取り; 正答=復号許可を、kms:ViaServiceが東京リージョンのS3サービスに一致する要求に限定する。; learning=kms:ViaServiceによる統合サービス経由への制限 / サービスが利用者に代わって行うKMS呼び出しと、ロールが直接送る呼び出しを区別できる。
- en: question SHA 70af6276fc6aa87a28f94c5eddf0caa0960deaa770c8b68c6efc1210779826d6; prompt=A report-retrieval role reads files encrypted with a customer managed KMS key in S3 in the; 正答=Limit the decryption permission to requests for which kms:ViaService matches the S3 service in the T; learning=Restricting access to an integrated service through kms:ViaService / This distinguishes KMS calls made by the service on the user's behalf from calls sent dire
- de: question SHA e92f71bd0b4c4b49db0af5a430c651fdad84e29c3ab7e14d5874a51925605d90; prompt=Eine Rolle zum Abrufen von Berichten liest Dateien, die mit einem vom Kunden verwalteten K; 正答=Beschränken Sie die Entschlüsselungsberechtigung auf Anforderungen, bei denen kms:ViaService dem S3-; learning=Zugriff über einen integrierten Service mit kms:ViaService beschränken / Damit lassen sich KMS-Aufrufe des Services im Namen des Benutzers von Aufrufen unterscheid
- es: question SHA 64fd667ce9187c8ae8d530772d2c4884f756b3def78822c3a3197002cb1ad201; prompt=Un rol utilizado para recuperar informes lee archivos cifrados con una clave de KMS admini; 正答=Limite el permiso de descifrado a las solicitudes en las que kms:ViaService coincida con el servicio; learning=Restringir el acceso mediante un servicio integrado usando kms:ViaServ / Esto distingue las llamadas a KMS realizadas por el servicio en nombre del usuario de las
- fr: question SHA d737467441428597a821c04b09450f67e5dc4c727bb23fb2595e8682dfc834df; prompt=Un rôle utilisé pour récupérer des rapports lit des fichiers chiffrés avec une clé KMS gér; 正答=Limiter l’autorisation de déchiffrement aux demandes pour lesquelles kms:ViaService correspond au se; learning=Limiter l’accès via un service intégré avec kms:ViaService / Cela permet de distinguer les appels KMS effectués par le service au nom de l’utilisateur
- it: question SHA 6f9c8db3a5d7b62a303ef2f9c4cd9c9dcbc06d00b8dd7fa9d07546e4c2f188b0; prompt=Un ruolo usato per recuperare report legge file crittografati con una chiave KMS gestita d; 正答=Limita l'autorizzazione di decrittografia alle richieste per cui kms:ViaService corrisponde al servi; learning=Limitare l'accesso tramite un servizio integrato usando kms:ViaService / In questo modo è possibile distinguere le chiamate KMS eseguite dal servizio per conto del
- ko: question SHA 05bd447d161be72575dec780f76f06615253f0048cb1ce72ed403e81a8c35227; prompt=보고서 검색 역할은 도쿄 리전의 S3에서 고객 관리형 KMS 키로 암호화된 파일을 읽는다. 필요한 S3 GetObject 권한은 이미 부여되어 있다. 동일한 키에; 正答=kms:ViaService가 도쿄 리전의 S3 서비스와 일치하는 요청으로 복호화 권한을 제한한다.; learning=kms:ViaService를 통한 통합 서비스 경유 액세스 제한 / 서비스가 사용자를 대신하여 수행하는 KMS 호출과 역할이 직접 보내는 호출을 구분할 수 있다.
- pt: question SHA e7b24523b3ef077f86faea933fc9a2f0c87a9023d93cbc2020ad7174d9293118; prompt=Uma função usada para obter relatórios lê arquivos criptografados com uma chave do KMS ger; 正答=Limite a permissão de descriptografia a solicitações nas quais kms:ViaService corresponda ao serviço; learning=Restringir o acesso por meio de um serviço integrado usando kms:ViaSer / Isso distingue chamadas do KMS feitas pelo serviço em nome do usuário de chamadas enviadas
- zh-CN: question SHA f904e33a0eb59e2f8ec236fd593ac1c8fac617724a0d6ae990b52ad76e30ac10; prompt=报表读取角色需要读取东京区域 S3 中使用客户管理的 KMS 密钥加密的文件。所需的 S3 GetObject 权限已经授予。现在需要重新检查同一密钥的权限，并且只允许 S3 在代; 正答=将解密权限限制为 kms:ViaService 与东京区域的 S3 服务匹配的请求。; learning=通过 kms:ViaService 限制经由集成服务的访问 / 这样可以区分服务代表用户发出的 KMS 调用和角色直接发送的调用。
- zh-TW: question SHA db1bb3a9fe9e99ca68b761ce5a12e9a93d81359bf6d4d2845bae39ae375b3f77; prompt=報表擷取角色需要讀取東京區域 S3 中使用客戶管理 KMS 金鑰加密的檔案。所需的 S3 GetObject 權限已獲授予。現在需要重新檢查同一金鑰的權限，並且只允許 S3 在代表; 正答=將解密權限限制為 kms:ViaService 符合東京區域 S3 服務的請求。; learning=透過 kms:ViaService 限制經由整合服務的存取 / 如此可以區分服務代表使用者發出的 KMS 呼叫，以及角色直接傳送的呼叫。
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

## scs-c03-d6-001
- revision: 1 / 正答: D,E
- AWS根拠: https://docs.aws.amazon.com/controltower/latest/controlreference/control-behavior.html — Control Tower proactive controlで作成前拒否、detective controlで既存逸脱検出。
- 誤答判断・条件変更: A/B/Cは監査報告・tag・Config配信で予防拒否と検出の組合せを満たさない。
- locale別実読境界:
- ja: question SHA be09ca9879ffd3e522a1fa9f7e470047ed30c3587d1c6053cc28e8ad6ededd89; prompt=Control Towerで、同じセキュリティ要件についてCloudFormationでの非準拠リソース作成は事前に拒否し、既存リソースやコンソールからの変更での逸脱は検出する。利; 正答=CloudFormationでの対象作成を検査するプロアクティブコントロールを有効にする。; learning=プロアクティブコントロールの事前確認と発見的コントロールの評価 / CloudFormationフックによる評価で、非準拠の構成をプロビジョニング前に失敗させられる。 実際にある対象リソースの状態を評価するため、CloudFormation以外から
- en: question SHA 838398d334c3080d163b676f7d07b4704159a2378eb222e1d90ab5a972be8c5e; prompt=In Control Tower, for the same security requirement, noncompliant resource creation throug; 正答=Enable a proactive control that evaluates target creation through CloudFormation.; learning=Predeployment checks with proactive controls and evaluation with detec / Evaluation through a CloudFormation hook can cause a noncompliant configuration to fail be
- de: question SHA 73873ae0ea28ff2c3b19d6c878b7c5a8212d45818f120eeb67faac64c3992d2b; prompt=In Control Tower müssen nicht konforme Ressourcenerstellungen über CloudFormation für dies; 正答=Aktivieren Sie ein proaktives Control, das die Erstellung der Zielressourcen über CloudFormation bew; learning=Prüfung vor der Bereitstellung mit proaktiven Controls und Bewertung m / Durch die Bewertung mithilfe eines CloudFormation-Hooks kann eine nicht konforme Konfigura
- es: question SHA 5741ccef8edef4c365edc162971fd3aef4462bb4f47d9e18d63517f9ee3eeab6; prompt=En Control Tower, para el mismo requisito de seguridad, la creación de recursos no conform; 正答=Habilite un control proactivo que evalúe la creación de los recursos de destino mediante CloudFormat; learning=Comprobaciones previas al despliegue con controles proactivos y evalua / La evaluación mediante un hook de CloudFormation puede hacer que una configuración no conf
- fr: question SHA 9be879b89cc8577ff418fb90fca48d7550bc6803dda168889a5fa4ad588e68ed; prompt=Dans Control Tower, pour la même exigence de sécurité, la création de ressources non confo; 正答=Activer un contrôle proactif qui évalue la création des ressources concernées via CloudFormation.; learning=Vérification préalable avec des contrôles proactifs et évaluation avec / L’évaluation au moyen d’un hook CloudFormation peut faire échouer une configuration non co
- it: question SHA 6f5668c528c1f5abecb597e791cd22ca1ee9b4ce717bfad5593bdd0de6638c18; prompt=In Control Tower, per lo stesso requisito di sicurezza, la creazione di risorse non confor; 正答=Abilita un controllo proattivo che valuti la creazione delle risorse di destinazione tramite CloudFo; learning=Verifiche prima della distribuzione con controlli proattivi e valutazi / La valutazione tramite un hook CloudFormation può causare il fallimento di una configurazi
- ko: question SHA d8ad69f68ef6561554303252d85c11853b21b38ebc8bd7fb891fd00ed35df103; prompt=Control Tower에서 동일한 보안 요구 사항에 대해 CloudFormation을 통한 비준수 리소스 생성은 사전에 거부하고, 기존 리소스 또는 콘솔에서의 ; 正答=CloudFormation을 통한 대상 생성 여부를 검사하는 사전 예방적 컨트롤을 활성화한다.; learning=사전 예방적 컨트롤을 통한 배포 전 확인과 탐지 컨트롤을 통한 평가 / CloudFormation hook을 통한 평가로 프로비저닝 전에 비준수 구성을 실패시킬 수 있다. 탐지 컨트롤은 실제 대상 리소스의 상태를 평가하므로 Cloud
- pt: question SHA 5b8d835ebad7d2a8ef5ce419a8e35fb3e203db30fbf8ec285466388378ba7939; prompt=No Control Tower, para o mesmo requisito de segurança, a criação de recursos não conformes; 正答=Habilite um controle proativo que avalie a criação dos recursos-alvo por meio do CloudFormation.; learning=Verificações antes da implantação com controles proativos e avaliação  / A avaliação por meio de um hook do CloudFormation pode fazer uma configuração não conforme
- zh-CN: question SHA 97f8d61a5cd83371f0f9a8f25f6c8e698a5284c51e62c058629b2e3e967e059d; prompt=在 Control Tower 中，对于同一安全要求，必须在事前拒绝通过 CloudFormation 创建不合规资源，同时检测现有资源或通过控制台进行的更改所造成的偏差。存在多个; 正答=启用一个检查通过 CloudFormation 创建目标资源的主动控制。; learning=使用主动控制进行部署前检查，以及使用检测性控制进行评估 / 通过 CloudFormation hook 进行评估，可以在预置前使不合规配置失败。检测性控制评估实际目标资源的状态，因此也可以覆盖通过 CloudFormation 以外路径进
- zh-TW: question SHA 17b6f7d05434c322fade073678c8325db5091c89b7d5a2ee3d7673a39afab834; prompt=在 Control Tower 中，針對相同的安全性要求，必須事先拒絕透過 CloudFormation 建立不符合規範的資源，同時偵測現有資源或透過主控台變更所造成的偏差。存在多; 正答=啟用檢查透過 CloudFormation 建立目標資源的主動式控制項。; learning=使用主動式控制項進行部署前檢查，以及使用偵測式控制項進行評估 / 透過 CloudFormation hook 評估，可以在佈建前使不符合規範的組態失敗。偵測式控制項會評估實際目標資源的狀態，因此也能涵蓋透過 CloudFormation 以外途
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|D,E|確認済み|PASS|
|en|確認済み|確認済み|確認済み|D,E|確認済み|PASS|
|de|確認済み|確認済み|確認済み|D,E|確認済み|PASS|
|es|確認済み|確認済み|確認済み|D,E|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|D,E|確認済み|PASS|
|it|確認済み|確認済み|確認済み|D,E|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|D,E|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|D,E|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|D,E|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|D,E|確認済み|PASS|

## scs-c03-d6-002
- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/controltower/latest/controlreference/ou-region-deny.html — 規制OUへregion deny controlを適用し承認regionとglobal services例外を確認する。
- 誤答判断・条件変更: A/C/Dは既定region・Config・全landing zone適用で対象OU/global例外条件を満たさない。
- locale別実読境界:
- ja: question SHA 7fe2218cc11d625554e921a8c189ee89f8d997935c2d6b5cf154afc9928145c4; prompt=Control Towerの規制対象OUにある本番アカウントは、許可済みリージョン以外でリージョナルワークロードを利用できない必要がある。別OUの検証環境とIAMなどの必要なグロー; 正答=規制対象OUにリージョン拒否コントロールを適用し、承認済みリージョンと必要なグローバルサービスの例外を確認する。; learning=OU単位のリージョン拒否とグローバルサービスの扱い / 組織の一部だけにリージョン境界を適用し、リージョン制限に適さない必要な操作を区別できる。
- en: question SHA a8a841d5f9a8f3e51e4b8424fe3c159cbb5226d244c61034a5ba9b804f509d7e; prompt=Production accounts in the regulated OU of Control Tower must not be able to use regional ; 正答=Apply a Region deny control to the regulated OU and verify exceptions for the approved Regions and r; learning=OU-level Region deny and handling global services / This applies a regional boundary only to part of the organization and distinguishes requir
- de: question SHA 08dc7c0f9c5411cb7c07f6e3928c76872bab1fd90ffc37bb465a2e59e0d78b5e; prompt=Produktionskonten in der regulierten OU von Control Tower dürfen keine regionalen Workload; 正答=Wenden Sie ein Region-Deny-Control auf die regulierte OU an und prüfen Sie Ausnahmen für die genehmi; learning=Region Deny auf OU-Ebene und Umgang mit globalen Services / Damit wird eine regionale Grenze nur auf einen Teil der Organisation angewendet, und erfor
- es: question SHA dc1d204d6286b6d3666fccbee710b5ce1a7d05f6ef3d61c06e2251604cc94004; prompt=Las cuentas de producción de la OU regulada de Control Tower no deben poder utilizar carga; 正答=Aplique un control de denegación de regiones a la OU regulada y compruebe las excepciones para las r; learning=Denegación de regiones a nivel de OU y gestión de servicios globales / Esto aplica un límite regional únicamente a una parte de la organización y distingue las o
- fr: question SHA 10ed92122834d61aafdcb36538bb10bb3e7e9aed719dbb7668b35294a4ddadf5; prompt=Les comptes de production de l’OU réglementée de Control Tower ne doivent pas pouvoir util; 正答=Appliquer un contrôle de refus de région à l’OU réglementée et vérifier les exceptions pour les régi; learning=Refus de région au niveau de l’OU et gestion des services globaux / Cela applique une limite régionale uniquement à une partie de l’organisation et distingue
- it: question SHA eaddb41d50767d520ed8912cc4a51ef76150cfef5803fa32e0dca20acd4cdcb6; prompt=Gli account di produzione nella OU regolamentata di Control Tower non devono poter usare c; 正答=Applica un controllo di rifiuto della regione alla OU regolamentata e verifica le eccezioni per le r; learning=Rifiuto della regione a livello di OU e gestione dei servizi globali / In questo modo applichi un limite regionale solo a una parte dell'organizzazione e disting
- ko: question SHA 786aff1817daa07176964eb6066a7a1726aaed7c1993d69385294582d2788c8b; prompt=Control Tower의 규제 대상 OU에 있는 프로덕션 계정은 승인된 리전 이외에서 리전별 워크로드를 사용할 수 없어야 한다. 다른 OU의 테스트 환경과 IA; 正答=규제 대상 OU에 리전 거부 컨트롤을 적용하고 승인된 리전과 필수 글로벌 서비스에 대한 예외를 확인한다.; learning=OU 단위 리전 거부와 글로벌 서비스 처리 / 조직의 일부에만 리전 경계를 적용하고 리전 제한에 적합하지 않은 필수 작업을 구분할 수 있다.
- pt: question SHA 77546ad5c66c6d6ee3c1cfcdf2276424030f1f789717acd6620eb72c37f2a86d; prompt=As contas de produção na OU regulamentada do Control Tower não podem usar workloads region; 正答=Aplique um controle de negação de Região à OU regulamentada e verifique as exceções para as Regiões ; learning=Negação de Região no nível da OU e tratamento de serviços globais / Isso aplica um limite regional somente a parte da organização e distingue operações necess
- zh-CN: question SHA 0b8243af9cfb4baeba19ce7f54f02243ee2367351cb5a40ff89338d97d16e228; prompt=Control Tower 受监管 OU 中的生产账户不得在已批准区域以外使用区域性工作负载。不同 OU 中的测试环境以及 IAM 等必需的全局服务不得受到影响。应在中央配置什么？; 正答=对受监管 OU 应用区域拒绝控制，并确认已批准区域和必需全局服务的例外。; learning=基于 OU 的区域拒绝与全局服务处理 / 这会只对组织的一部分应用区域边界，并区分不适合进行区域限制的必需操作。
- zh-TW: question SHA f9bee5582876a1d451d7e8fe25f4bc60cab4895f6cd3329ba05c1a0cf5573cd1; prompt=Control Tower 受規範 OU 中的生產帳戶不得在核准區域以外使用區域性工作負載。不同 OU 中的測試環境，以及 IAM 等必要的全域服務不得受到影響。應在中央設定什麼？; 正答=對受規範 OU 套用區域拒絕控制項，並確認核准區域和必要全域服務的例外。; learning=以 OU 為單位的區域拒絕與全域服務處理 / 這會只對組織的一部分套用區域邊界，並區分不適合進行區域限制的必要操作。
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

## scs-c03-d6-003
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/waf/latest/developerguide/waf-policies.html — Firewall Manager WAF policyをALB対象、OU対象、自動修復で設定する。
- 誤答判断・条件変更: A/B/Dは記録/集約/単一ACL作成で新規ALB自動適用を実現しない。
- locale別実読境界:
- ja: question SHA d1375730c841eb9b6959983de76f7b103fa6e68bf156d2673d8c590db8f54057; prompt=複数のメンバーアカウントで公開ALBを管理する。Firewall Managerの管理者と必要な前提設定は済んでいる。既存に加え、今後の対象OUのALBにも、事業チームの個別対応を; 正答=ALBを対象タイプとするFirewall ManagerのAWS WAFポリシーを作り、対象OUに自動修復を適用する。; learning=Firewall ManagerのAWS WAFポリシーと自動修復の範囲 / 中央で決めたスコープ内の対象リソースへ保護を適用し、新規対象にも自動で対応できる。
- en: question SHA a3fe0593fdf753f9625549979c1ab646b9802606fda77c624cb1ba384711e4b6; prompt=A company manages public ALBs across multiple member accounts. The Firewall Manager admini; 正答=Create a Firewall Manager AWS WAF policy with ALB as the resource type and apply automatic remediati; learning=Scope of Firewall Manager AWS WAF policies and automatic remediation / This applies centrally defined protection to resources within the defined scope and can au
- de: question SHA 2ab9c0fe9eaec8623a97420d81719261b22635a853c09bebd8b92a37b6924d11; prompt=Ein Unternehmen verwaltet öffentliche ALBs in mehreren Mitgliedskonten. Der Firewall-Manag; 正答=Eine Firewall-Manager-AWS-WAF-Richtlinie mit ALB als Ressourcentyp erstellen und die automatische Be; learning=Umfang von Firewall-Manager-AWS-WAF-Richtlinien und automatischer Behe / Damit wird zentral definierter Schutz auf Ressourcen innerhalb des festgelegten Umfangs an
- es: question SHA e33e2093b009efb95acfb41ae7621299eb440d5b3e2e2829ff54a40559ea560c; prompt=Una empresa administra ALB públicos en varias cuentas miembro. El administrador de Firewal; 正答=Crear una política de AWS WAF de Firewall Manager con ALB como tipo de recurso y aplicar la correcci; learning=Ámbito de las políticas de AWS WAF de Firewall Manager y de la correcc / Esto aplica la protección definida de forma centralizada a los recursos dentro del ámbito
- fr: question SHA 44211c51a42680d1b7b1b8d27d321bda59bdeef61b81d5eba7954d4ecbbeb91b; prompt=Une entreprise gère des ALB publics dans plusieurs comptes membres. L’administrateur de Fi; 正答=Créer une stratégie AWS WAF de Firewall Manager dont le type de ressource est ALB, puis appliquer la; learning=Périmètre des stratégies AWS WAF de Firewall Manager et de la correcti / Cette configuration applique la protection définie de manière centralisée aux ressources d
- it: question SHA 1e61a79ea16d5b181bcb837e384403292fd659b0e9db903605048f53db9d2441; prompt=Un’azienda gestisce ALB pubblici in più account membri. L’amministratore di Firewall Manag; 正答=Creare una policy AWS WAF di Firewall Manager con ALB come tipo di risorsa e applicare la correzione; learning=Ambito delle policy AWS WAF di Firewall Manager e della correzione aut / Questa configurazione applica la protezione definita centralmente alle risorse incluse nel
- ko: question SHA 4c1f2286bfec38950fd20e2051e4e6ba6853dda812d1f78c8911d29aa8d7683a; prompt=한 회사가 여러 멤버 계정에서 퍼블릭 ALB를 관리합니다. Firewall Manager 관리자와 필요한 모든 사전 설정은 이미 완료되었습니다. 기존 ALB뿐 아; 正答=리소스 유형으로 ALB를 지정한 Firewall Manager AWS WAF 정책을 생성하고 대상 OU에 자동 복구를 적용합니다.; learning=Firewall Manager AWS WAF 정책과 자동 복구의 범위 / 중앙에서 정의한 보호를 지정된 범위의 리소스에 적용하고 새 대상 리소스에도 자동으로 대응할 수 있습니다.
- pt: question SHA 8e0373384042ebecf387341cde4bd28b5add0baa7435c197e58ce1410e2e30fa; prompt=Uma empresa gerencia ALBs públicos em várias contas-membro. O administrador do Firewall Ma; 正答=Criar uma política do AWS WAF do Firewall Manager com ALB como tipo de recurso e aplicar a correção ; learning=Escopo das políticas do AWS WAF do Firewall Manager e da correção auto / Isso aplica a proteção definida centralmente aos recursos dentro do escopo e pode tratar a
- zh-CN: question SHA 1d66db0a98b46dcbda5de0afbbde774e4f9280253ae6b8b43e009291a003bf90; prompt=某公司在多个成员账户中管理公有 ALB。Firewall Manager 管理员和所有必要的前置设置均已完成。除现有 ALB 外，还必须将组织统一的 AWS WAF 规则应用于目标; 正答=创建资源类型为 ALB 的 Firewall Manager AWS WAF 策略，并对目标 OU 应用自动修复。; learning=Firewall Manager AWS WAF 策略和自动修复的范围 / 这会将集中定义的保护应用于指定范围内的资源，并能自动处理新的目标资源。
- zh-TW: question SHA dbe2b3136244d3703da337709e2e942e408093a1858d140ed7f48235a700d7f1; prompt=某公司在多個成員帳戶中管理公有 ALB。Firewall Manager 管理員和所有必要的先決設定都已完成。除了現有 ALB 外，還必須將組織統一的 AWS WAF 規則套用至目; 正答=建立資源類型為 ALB 的 Firewall Manager AWS WAF 政策，並對目標 OU 套用自動修復。; learning=Firewall Manager AWS WAF 政策與自動修復的範圍 / 這會將集中定義的保護套用至指定範圍內的資源，並能自動處理新的目標資源。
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

## scs-c03-d6-004
- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/config/latest/developerguide/required-tags.html — AWS Config required-tags ruleでEC2のCostCenterキー存在と値を継続評価する。
- 誤答判断・条件変更: A/B/Dは検索・OU継承・単一値固定で未付与キーを評価しない。
- locale別実読境界:
- ja: question SHA 9f751d580fb5f0d58d26667a1e6ae6612d30adb0f107bd0ef69860af009a9896; prompt=組織は基本的なタグ値の準拠ポリシーでCostCenterタグの許容値を管理する。対応する既存のEC2インスタンスにはCostCenterキー自体が付いていないものもあり、その一覧を; 正答=AWS ConfigでEC2のCostCenterの存在を評価する必須タグルールを追加する。; learning=タグ値の準拠と既存リソースのタグ欠落の検出 / 付いている値の標準化に加え、キー自体がない既存リソースも検出できる。
- en: question SHA 40dae0587f3807c29e20cfe781f87db196e4d22bbba1ad3a4fe660639e5da546; prompt=An organization manages the permitted values for the CostCenter tag through a basic tag-va; 正答=Add an AWS Config required-tag rule that evaluates whether EC2 instances have the CostCenter key.; learning=Tag-value compliance and detecting missing tags on existing resources / In addition to standardizing values that are present, this can detect existing resources f
- de: question SHA 8406060d0dc668e5f1c1670baceda13b53f6fb6c3b701a74ff24d5468354e4ae; prompt=Eine Organisation verwaltet die zulässigen Werte des Tags CostCenter mit einer grundlegend; 正答=In AWS Config eine Regel für erforderliche Tags hinzufügen, die bewertet, ob EC2-Instances den Schlü; learning=Compliance von Tag-Werten und Erkennung fehlender Tags bei vorhandenen / Damit lassen sich neben der Standardisierung vorhandener Werte auch bestehende Ressourcen
- es: question SHA 50770eb45f8843774d44bef5706586cb753b7892bb37663aab43dda293bc101a; prompt=Una organización administra los valores permitidos de la etiqueta CostCenter mediante una ; 正答=Añadir en AWS Config una regla de etiquetas obligatorias que evalúe si las instancias EC2 tienen la ; learning=Cumplimiento de valores de etiquetas y detección de etiquetas ausentes / Además de estandarizar los valores presentes, esto puede detectar recursos existentes a lo
- fr: question SHA c9481a27e91d74ac2fb7ed12140b70d7043c515fa381ee8ca53820123f6d5a78; prompt=Une organisation gère les valeurs autorisées de la balise CostCenter au moyen d’une straté; 正答=Ajouter dans AWS Config une règle de balises obligatoires qui évalue la présence de la clé CostCente; learning=Conformité des valeurs de balises et détection des balises manquantes  / En plus de standardiser les valeurs présentes, cette règle peut détecter les ressources ex
- it: question SHA 4e0c50b8d77db47007b0da8ad287fc8b70df58671de935af92b2285aaa38f401; prompt=Un’organizzazione gestisce i valori consentiti per il tag CostCenter tramite una policy di; 正答=Aggiungere in AWS Config una regola per i tag obbligatori che valuti se le istanze EC2 hanno la chia; learning=Conformità dei valori dei tag e rilevamento dei tag mancanti nelle ris / Oltre a standardizzare i valori presenti, questa regola può rilevare le risorse esistenti
- ko: question SHA 780cdb92b7cc9951967a1f0bf81a417e0e8bf94f996f12a813bb83537b9fd949; prompt=조직은 기본 태그 값 규정 준수 정책으로 CostCenter 태그의 허용 값을 관리합니다. 일부 기존 EC2 인스턴스에는 CostCenter 키 자체가 없으며, ; 正答=AWS Config에서 EC2에 CostCenter 키가 있는지 평가하는 필수 태그 규칙을 추가합니다.; learning=태그 값 규정 준수와 기존 리소스의 태그 누락 탐지 / 존재하는 태그 값을 표준화할 뿐 아니라 키 자체가 누락된 기존 리소스도 탐지할 수 있습니다.
- pt: question SHA 62b018c3ec79d2b25b841425114da292b9a3ee6bd569d6897a7ccb3f061d1e48; prompt=Uma organização gerencia os valores permitidos para a tag CostCenter por meio de uma polít; 正答=Adicionar uma regra de tags obrigatórias no AWS Config para avaliar se as instâncias EC2 têm a chave; learning=Conformidade de valores de tags e detecção de tags ausentes em recurso / Além de padronizar os valores presentes, isso pode detectar recursos existentes cuja própr
- zh-CN: question SHA f17906ff4fa1ba4c980610a3319cae2e43278a645e2cd392f269785af820ae37; prompt=组织通过基本的标签值合规策略管理 CostCenter 标签的允许值。一些现有 EC2 实例完全没有 CostCenter 键，组织希望持续检测并列出这些实例。必须保留标签值策略。; 正答=在 AWS Config 中添加必需标签规则，评估 EC2 实例是否存在 CostCenter 键。; learning=标签值合规与现有资源缺少标签的检测 / 除了规范已存在标签的值外，还可以检测现有资源是否缺少该键。
- zh-TW: question SHA 2039e7cbdda697a2fd92bfef00c95281cbaf6ee703e3f3c42d8e8bb084bdb869; prompt=組織透過基本的標籤值合規政策管理 CostCenter 標籤的允許值。有些現有 EC2 執行個體完全沒有 CostCenter 金鑰，組織希望持續偵測並列出這些執行個體。必須保留標; 正答=在 AWS Config 中新增必要標籤規則，評估 EC2 執行個體是否存在 CostCenter 金鑰。; learning=標籤值合規與偵測現有資源缺少標籤 / 除了標準化已存在標籤的值外，也能偵測現有資源是否缺少該金鑰。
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

### 2026-12-19 の再照合

問いかけと選択数の表現を再確認した。複数選択で重複指示を削った箇所は、残した問いで2つ選ぶと分かる。 対象は scs-c03-practice-04、scs-c03-d6-001、scs-c03-d6-002。 規制対象OUの本番だけを制限する。全10言語で別OUとIAMの例外を確認し、全体に制限をかけるDを除外してBを維持した。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
