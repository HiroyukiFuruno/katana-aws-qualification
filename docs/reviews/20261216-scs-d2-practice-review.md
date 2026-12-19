# SCS-C03 次回未監査10問 gate草案（2026-12-16）

対象: scs-c03-d2-001, scs-c03-d2-002, scs-c03-d2-003, scs-c03-d2-004, scs-c03-d2-005, scs-c03-d2-006, scs-c03-d2-007, scs-c03-d2-008, scs-c03-practice-10, scs-c03-d3-001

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

## scs-c03-d2-001

- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html — AWS公式ドキュメント
- 誤答判断・条件変更: A/B/Dは稼働証拠を失う、既存接続を切らない、SG合成を誤認。NACL拒否をSGだけに変えると既存追跡接続が残る。
- locale別比較（抜粋は実読した各localeのpromptと正答choiceの意味境界）
- ja: question SHA bf32a578ec98e5d17de89e7b8457ab5075ac0b24ff517e9ac567b8a4e3f2590b; prompt意味=インシデント対応用に用意したサブネットには、いま隔離対象のEC2が1台だけ動作している。稼働状態を証拠採取まで維持する必要がある。許可を外したセキュリティグループに切り替えても、追; 正答choice=対象サブネットに隔離用ネットワークACLを適用し、その送受信を拒否する。; learning=セキュリティグループのコネクション追跡とステートレスな遮断 / ネットワークACLはステートレスなので、確立済みの接続も各パケットで拒否できる。他のインスタンスがいない範囲で影響を抑えられる。
- en: question SHA 3c6bcbad9206844a8336b99d063f91d000c244110300cb6a2e697b916f4c0b29; prompt意味=The subnet prepared for incident response currently contains only one EC2 instance, which ; 正答choice=Apply an isolation network ACL to the target subnet and deny its inbound and outbound traffic.; learning=Security group connection tracking and stateless blocking / Because a network ACL is stateless, it can deny each packet, including packets on established connec
- de: question SHA 191c65c67fd6a95307a68993a6b2efd75adda58b84afcb17bdc13d80c96e4fb9; prompt意味=Das für die Incident Response vorbereitete Subnetz enthält derzeit nur eine EC2-Instance, ; 正答choice=Eine isolierende Netzwerk-ACL auf das Zielsubnetz anwenden und den ein- und ausgehenden Datenverkehr; learning=Verbindungsverfolgung von Sicherheitsgruppen und zustandslose Sperrung / Eine Netzwerk-ACL ist zustandslos und kann daher jedes Paket ablehnen, auch Pakete bestehender Verbi
- es: question SHA bb005975bc9546e981c7c35a6585e7433cf350183c473354e00a0f188581cca7; prompt意味=La subred preparada para la respuesta a incidentes contiene actualmente una sola instancia; 正答choice=Aplicar una ACL de red de aislamiento a la subred de destino y denegar el tráfico entrante y salient; learning=Seguimiento de conexiones de grupos de seguridad y bloqueo sin estado / Como la ACL de red no tiene estado, puede denegar cada paquete, incluidos los de conexiones establec
- fr: question SHA e9f188ab455a8daf644bf04744e7ce863e6aebe2832fa9e012f05c530a6d360e; prompt意味=Le sous-réseau préparé pour la réponse aux incidents ne contient actuellement qu’une seule; 正答choice=Appliquer une ACL réseau d’isolement au sous-réseau cible et en refuser le trafic entrant et sortant; learning=Suivi des connexions des groupes de sécurité et blocage sans état / Une ACL réseau étant sans état, elle peut refuser chaque paquet, y compris ceux des connexions établ
- it: question SHA e3d8d3e9630333e3e90e00dade2cc0483b25a0897004f013703943279e3eb779; prompt意味=La sottorete preparata per la risposta agli incidenti contiene attualmente una sola istanz; 正答choice=Applicare una ACL di rete di isolamento alla sottorete di destinazione e negare il traffico in entra; learning=Tracciamento delle connessioni dei gruppi di sicurezza e blocco stateless / Poiché una ACL di rete è stateless, può negare ogni pacchetto, compresi quelli delle connessioni sta
- ko: question SHA 28420181d89d51ad8584cd0ec4e2d112da0bd3ef8baac6bb5ff3d88c9826281d; prompt意味=인시던트 대응을 위해 준비한 서브넷에는 현재 격리 대상 EC2 인스턴스 한 대만 실행 중이다. 증거를 수집할 때까지 인스턴스를 실행 상태로 유지해야 한다. 허용 ; 正答choice=대상 서브넷에 격리용 네트워크 ACL을 적용해 인바운드 및 아웃바운드 트래픽을 거부한다.; learning=보안 그룹의 연결 추적과 상태 비저장 차단 / 네트워크 ACL은 상태 비저장이므로 이미 설정된 연결의 패킷을 포함해 각 패킷을 거부할 수 있다. 서브넷에 다른 인스턴스가 없어 영향 범위를 제한할 수 있다.
- pt: question SHA b1c9185c2f16d7454f5b4adc301113cb290b2420380d744e666d413ed0d5da3c; prompt意味=A sub-rede preparada para resposta a incidentes contém atualmente apenas uma instância do ; 正答choice=Aplicar uma ACL de rede de isolamento à sub-rede de destino e negar o tráfego de entrada e de saída.; learning=Rastreamento de conexões do grupo de segurança e bloqueio sem estado / Como a ACL de rede é sem estado, ela pode negar cada pacote, inclusive os de conexões já estabelecid
- zh-CN: question SHA ec7f1aad85598cebaada52e16e818fea43a925912c8a51710cc1c935480e5138; prompt意味=为事件响应准备的子网中目前只有一台正在隔离的 EC2 实例。必须保持实例运行，直到完成证据采集。切换到已移除允许规则的安全组后，仍有一条已建立且受连接跟踪的外部连接。下一步应采取什; 正答choice=在目标子网上应用隔离网络 ACL，并拒绝其入站和出站流量。; learning=安全组连接跟踪与无状态阻断 / 网络 ACL 是无状态的，因此可以拒绝每个数据包，包括已建立连接上的数据包。由于子网中没有其他实例，影响范围有限。
- zh-TW: question SHA f6f82a497030e6306e949ded336abd2bbad137271f04f43fa34d4d07e3d881ac; prompt意味=為事件回應準備的子網路中，目前只有一個正在隔離的 EC2 執行個體。必須讓執行個體持續運作，直到完成證據蒐集。切換至已移除允許規則的安全群組後，仍有一條已建立且受連線追蹤的外部連線; 正答choice=在目標子網路套用隔離用網路 ACL，並拒絕其傳入與傳出流量。; learning=安全群組連線追蹤與無狀態封鎖 / 網路 ACL 是無狀態的，因此可以拒絕每個封包，包括已建立連線上的封包。由於子網路中沒有其他執行個體，影響範圍有限。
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

## scs-c03-d2-002

- revision: 1 / 正答: A
- AWS根拠: https://docs.aws.amazon.com/IAM/latest/UserGuide/securing_access-keys.html — AWS公式ドキュメント
- 誤答判断・条件変更: B/C/Dはpasswordだけ、キー削除再作成、流出キーactive維持で不成立。別キーを無効化対象に変えると要件外。
- locale別比較（抜粋は実読した各localeのpromptと正答choiceの意味境界）
- ja: question SHA 10aa68cb8642ac7e02943a7543f8bccb4c9437252db88af993d61eade32e5c5b; prompt意味=監査通知でバッチ用IAMユーザーの一方のアクセスキーが露出した。ワークロードは検証済みの別ロールへ切替済みで、流出したキーを直ちに無効化する。同じユーザーの別キーとは区別し、調査期; 正答choice=露出したアクセスキーだけをInactiveにし、アクセスキーIDと関連ログを調査記録に保存する。; learning=IAMユーザーのキー単位の状態と既存アクセス経路 / キーを削除せず、そのキーを使う新たな認証要求を停止できる。発行済みの別の一時セッションがあれば別に調べる。
- en: question SHA d6644afe0d7a83c15f7dd2899033b3f05c40ccb118aee7a9efbb976d651767a3; prompt意味=An audit alert reports that one access key for a batch IAM user was exposed. The workload ; 正答choice=Set only the exposed access key to Inactive, and save its access key ID and related logs in the inve; learning=Per-key status for IAM users and existing access paths / This stops new authentication requests using the key without deleting it. Investigate any other temp
- de: question SHA 039f455526a2b98f215360736ef0cd7a2d50b42eb27b3642b5d05aa44bca664a; prompt意味=Eine Audit-Benachrichtigung meldet, dass einer der Zugriffsschlüssel eines IAM-Benutzers f; 正答choice=Nur den offengelegten Zugriffsschlüssel auf Inactive setzen und seine Zugriffsschlüssel-ID sowie zug; learning=Schlüsselstatus pro IAM-Benutzer und bestehende Zugriffspfade / Dadurch werden neue Authentifizierungsanfragen mit diesem Schlüssel unterbunden, ohne ihn zu löschen
- es: question SHA 2e2760fcf4fbd42d8a6e315df7fb9938f98f681dbf37de47dac41f9185796e45; prompt意味=Una alerta de auditoría indica que se expuso una de las claves de acceso de un usuario de ; 正答choice=Establecer únicamente en Inactive la clave de acceso expuesta y guardar su ID de clave de acceso y l; learning=Estado por clave de los usuarios de IAM y vías de acceso existentes / Esto detiene las nuevas solicitudes de autenticación que usan la clave sin eliminarla. Investigue po
- fr: question SHA 57ecf1cc889cbf7fb0b39feac03c54cfd8bb81714bd8ee29df9fcd160bdd9ad6; prompt意味=Une alerte d’audit indique qu’une des clés d’accès d’un utilisateur IAM utilisé pour un tr; 正答choice=Définir uniquement la clé d’accès exposée sur Inactive et enregistrer son ID de clé d’accès ainsi qu; learning=État individuel des clés des utilisateurs IAM et voies d’accès existantes / Cela empêche les nouvelles demandes d’authentification utilisant cette clé sans la supprimer. Examin
- it: question SHA 2ad7a3bcba6823af9567783ae81dc05c6a0b2a9aff7dc0b0857570d5d3d33d7d; prompt意味=Un avviso di audit segnala che una delle chiavi di accesso di un utente IAM per l’elaboraz; 正答choice=Impostare su Inactive solo la chiave di accesso esposta e salvare il relativo ID della chiave di acc; learning=Stato delle singole chiavi degli utenti IAM e percorsi di accesso esistenti / In questo modo si impediscono nuove richieste di autenticazione che usano la chiave senza eliminarla
- ko: question SHA af97d096b189023bb7755d05055054bbf1406ef12e86ead70842b21e89ff75f0; prompt意味=감사 알림에 따라 배치용 IAM 사용자의 액세스 키 하나가 노출된 사실이 확인되었다. 워크로드는 검증된 대체 역할로 이미 전환되었으며, 노출된 키를 즉시 비활성화; 正答choice=노출된 액세스 키만 Inactive로 설정하고, 액세스 키 ID와 관련 로그를 조사 기록에 저장한다.; learning=IAM 사용자의 키별 상태와 기존 액세스 경로 / 키를 삭제하지 않고도 해당 키를 사용하는 새 인증 요청을 중지할 수 있다. 이미 발급된 다른 임시 세션이 있다면 별도로 조사한다.
- pt: question SHA e503fa15c5fc237ff50fa2049d6e0a92e2bdd0ab4ca639d3e6823250dcb2fe75; prompt意味=Um alerta de auditoria informou que uma das chaves de acesso de um usuário do IAM usado em; 正答choice=Definir como Inactive somente a chave de acesso exposta e salvar o ID da chave de acesso e os logs r; learning=Status por chave para usuários do IAM e caminhos de acesso existentes / Isso interrompe novas solicitações de autenticação que usam a chave sem excluí-la. Investigue separa
- zh-CN: question SHA d87ddd7f4ea3d22dd7b8e34798a836458b6190e328a6f161f84c9d7ccfcf6efc; prompt意味=审计通知显示，批处理 IAM 用户的一把访问密钥已泄露。工作负载已切换到经过验证的备用角色，必须立即停用泄露的密钥。要将其与同一用户的另一把密钥区分开，并在调查期间保留该密钥的管理; 正答choice=仅将泄露的访问密钥设为 Inactive，并将其访问密钥 ID 和相关日志保存在调查记录中。; learning=IAM 用户单个密钥的状态与现有访问途径 / 这样无需删除密钥，就能停止使用该密钥进行新的身份验证请求。对于已签发的其他临时会话，应另行调查。
- zh-TW: question SHA 5196952d13f8b62b781cd80a95b06e1e5e5979318aea041e15d429fd10a16456; prompt意味=稽核通知指出，批次處理 IAM 使用者的一把存取金鑰已外洩。工作負載已切換至經過驗證的替代角色，必須立即停用外洩的金鑰。請將它與同一使用者的另一把金鑰區分開，並在調查期間保留該金鑰; 正答choice=只將外洩的存取金鑰設為 Inactive，並將其存取金鑰 ID 和相關日誌保存在調查記錄中。; learning=IAM 使用者的個別金鑰狀態與既有存取途徑 / 不必刪除金鑰，就能停止使用該金鑰的新驗證請求。若有其他已簽發的暫時工作階段，應另外調查。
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

## scs-c03-d2-003

- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10-bp04.html — AWS公式ドキュメント
- 誤答判断・条件変更: A/B/Cは黙読・権限変更・本番停止。実環境操作を許す条件ならFIS等を別評価するが本問は机上演習。
- locale別比較（抜粋は実読した各localeのpromptと正答choiceの意味境界）
- ja: question SHA ce0c098a137a43d122dc41c2c8f93d9aeee348cb653168dc63d595f56862532d; prompt意味=新設のチームは、想定した重大インシデントで誰が隔離を承認し、運用・法務・経営へどの順序で連絡するかを確認したい。本番トラフィックやIAMの権限には操作を加えず、対応者がシナリオに沿; 正答choice=机上演習を開き、シナリオを段階的に提示して、判断と連絡を担当者に説明してもらい不足を記録する。; learning=机上演習で確認する意思決定、役割、連絡経路 / 運用環境を変更せずに複数部門の役割、判断、承認経路を通して検証できる。
- en: question SHA dc622709b840ee282c9acfd81303218a1c45d448dd1d798df6e035c6fdd89403; prompt意味=A newly formed team wants to confirm who would approve isolation during a serious incident; 正答choice=Hold a tabletop exercise, present the scenario in stages, ask responders to explain their decisions ; learning=Decisions, roles, and communication paths examined in a tabletop exercise / This lets the team work through roles, decisions, and approval paths across departments without chan
- de: question SHA aeaae0f95ca785aed07516d4ff505bd0d94f5338ca392f902f031fe36081770e; prompt意味=Ein neu gegründetes Team möchte klären, wer bei einem schweren Incident die Isolierung gen; 正答choice=Eine Tabletop-Übung durchführen, das Szenario schrittweise vorstellen, die Einsatzkräfte ihre Entsch; learning=In einer Tabletop-Übung geprüfte Entscheidungen, Rollen und Kommunikationswege / So lassen sich Rollen, Entscheidungen und Genehmigungswege über mehrere Abteilungen hinweg prüfen, o
- es: question SHA a972a3bcabd0cfdcac1c3956d263895767697159b097c30fdaf6690aecd2a1ae; prompt意味=Un equipo recién formado quiere confirmar quién aprobaría el aislamiento durante un incide; 正答choice=Organizar un ejercicio de mesa, presentar el escenario por etapas, pedir a los responsables que expl; learning=Decisiones, roles y vías de comunicación que se comprueban en un ejercicio de mesa / Esto permite comprobar los roles, las decisiones y los flujos de aprobación entre departamentos sin
- fr: question SHA ea3f23b5cdde6a3e22a534b5445dc730ec883464bc82b9872bab494bb5bc8994; prompt意味=Une équipe récemment constituée veut confirmer qui approuverait l’isolement lors d’un inci; 正答choice=Organiser un exercice sur table, présenter le scénario par étapes, demander aux intervenants d’expli; learning=Décisions, rôles et circuits de communication examinés lors d’un exercice sur table / Cela permet d’examiner les rôles, les décisions et les circuits d’approbation entre services sans mo
- it: question SHA 8290a7cbefe416b42ca1fd085a2bdc08172985648d7fb5a4fa34e20b617a0b48; prompt意味=Un team appena costituito vuole verificare chi approverebbe l’isolamento durante un grave ; 正答choice=Svolgere un’esercitazione da tavolo, presentare lo scenario per fasi, chiedere ai responsabili di sp; learning=Decisioni, ruoli e percorsi di comunicazione verificati in un’esercitazione da tavolo / Questo consente di esaminare ruoli, decisioni e percorsi di approvazione tra reparti senza modificar
- ko: question SHA 60d16fe1741f3d7ff69abd214e9e8ca5bc666a12cc8e324ee37155eb9ee3d704; prompt意味=새로 구성된 팀은 심각한 인시던트가 발생했을 때 누가 격리를 승인하고 운영, 법무, 경영진에 어떤 순서로 연락할지 확인하려 한다. 대응 담당자가 시나리오에 따라 ; 正答choice=테이블톱 훈련을 열고 시나리오를 단계별로 제시한 뒤 대응 담당자에게 의사결정과 연락 방식을 설명하게 하고 공백을 기록한다.; learning=테이블톱 훈련으로 확인하는 의사결정, 역할, 커뮤니케이션 경로 / 프로덕션 환경을 변경하지 않고도 여러 부서의 역할, 판단, 승인 경로를 차례로 검토할 수 있다.
- pt: question SHA 093f661a40c4f85080270279af2f9b167aa7f0aa1907fbcb3920755d954d41e7; prompt意味=Uma equipe recém-formada quer confirmar quem aprovaria o isolamento durante um incidente g; 正答choice=Realizar um exercício de mesa, apresentar o cenário em etapas, pedir aos responsáveis que expliquem ; learning=Decisões, funções e vias de comunicação examinadas em um exercício de mesa / Isso permite examinar as funções, decisões e vias de aprovação entre departamentos sem alterar o amb
- zh-CN: question SHA 9bc4d85ee4d489ec67ab9d46cef9f604d4f915abe548f6606659205bad2f0a8e; prompt意味=新成立的团队希望确认发生严重事件时由谁批准隔离，以及应按什么顺序通知运营、法务和管理层。团队需要开展首次演练，由响应人员根据场景进行决策，且不操作生产流量或 IAM 权限。应采取什; 正答choice=开展桌面推演，分阶段呈现事件场景，让响应人员说明其决策和沟通方式，并记录发现的漏洞。; learning=通过桌面推演检验决策、角色和沟通流程 / 这可以在不更改生产环境的情况下，完整检验各部门的角色、决策和审批流程。
- zh-TW: question SHA 0a941f10f9f4e462be570b28fbbb6286bb7f0ff42b78dffc587cca18478bb8f0; prompt意味=新成立的團隊想確認發生重大事件時由誰核准隔離，以及應依什麼順序通知營運、法務與高階主管。團隊需要進行首次演練，由回應人員依據情境做出決策，且不操作正式環境流量或 IAM 權限。應採; 正答choice=舉行桌上演練，分階段呈現情境，請回應人員說明決策與聯絡方式，並記錄發現的缺口。; learning=透過桌上演練檢驗決策、角色與溝通途徑 / 這樣可以在不變更正式環境的情況下，逐步檢驗各部門的角色、決策與核准流程。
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

## scs-c03-d2-004

- revision: 1 / 正答: D
- AWS根拠: https://docs.aws.amazon.com/detective/latest/userguide/groups-about.html — AWS公式ドキュメント
- 誤答判断・条件変更: A/B/CはInspector/タグ/archiveで行動相関を示さない。単一findingだけならgroup比較の前提が変わる。
- locale別比較（抜粋は実読した各localeのpromptと正答choiceの意味境界）
- ja: question SHA d0288f740bbdfaca814839df61902f736db06af99dfdca43d5239d4cf9959e59; prompt意味=GuardDutyの複数の検出結果が同じ時間帯に発生した。管理アカウントでは以前からDetectiveの行動グラフに対象アカウントを含めている。調査担当者は、検出に関係する主体とリ; 正答choice=Detectiveの検出結果グループから関連エンティティを辿り、行動グラフの時間帯別の情報を照合する。; learning=Detectiveの検出結果グループを使う関連性の調査 / 共通するエンティティや行動から候補を絞り、関係を同じ調査で比較できる。
- en: question SHA a151283c01672c52fa883dad3b08a785036ababdf505e8a1bd296b310a9b6445; prompt意味=Several GuardDuty findings occurred during the same time period. The management account ha; 正答choice=Follow related entities from the Detective finding group and compare time-based information in the b; learning=Investigating relationships with Detective finding groups / Shared entities and behavior can narrow the candidates and be compared together in the same investig
- de: question SHA 44795b1e1f0a2f372a81f1e2e44774e394262cc103bf6dcefca54075065fd8be; prompt意味=Mehrere GuardDuty-Findings sind im selben Zeitraum aufgetreten. Das Verwaltungskonto hat d; 正答choice=Von der Detective-Finding-Gruppe aus den zugehörigen Entitäten folgen und zeitbezogene Informationen; learning=Beziehungen mithilfe von Detective-Finding-Gruppen untersuchen / Gemeinsame Entitäten und Verhaltensweisen grenzen die Kandidaten ein und lassen sich innerhalb derse
- es: question SHA 4418535e18f6e35c704342e896f9897c20c9542c583d0b8b084c545b2566dfa7; prompt意味=Se produjeron varios hallazgos de GuardDuty durante el mismo periodo. La cuenta de adminis; 正答choice=Seguir las entidades relacionadas desde el grupo de hallazgos de Detective y comparar la información; learning=Investigar relaciones mediante grupos de hallazgos de Detective / Las entidades y los comportamientos compartidos permiten acotar los candidatos y comparar sus relaci
- fr: question SHA a3aecfc283b573c41263385f297d4a725f31292245ebc02e6808a294729bf768; prompt意味=Plusieurs résultats GuardDuty sont survenus pendant la même période. Le compte de gestion ; 正答choice=Suivre les entités associées à partir du groupe de résultats Detective et comparer les informations ; learning=Étudier les relations avec les groupes de résultats Detective / Les entités et les comportements communs permettent de réduire le nombre de candidats et de comparer
- it: question SHA 77323a5b773e46e1eb4a76d30c723b97245d6027c5a214d68748ddd91ff92ea7; prompt意味=Diversi risultati di GuardDuty si sono verificati nello stesso periodo. L’account di gesti; 正答choice=Seguire le entità correlate dal gruppo di risultati Detective e confrontare le informazioni temporal; learning=Indagare le relazioni tramite i gruppi di risultati Detective / Le entità e i comportamenti condivisi consentono di restringere i candidati e confrontarne le relazi
- ko: question SHA 800805316db776eaa423050b9593a069504a0258d11bf7cffc01e508922ae9d7; prompt意味=여러 GuardDuty 조사 결과가 같은 시간대에 발생했다. 관리 계정에는 이전부터 대상 계정이 Detective 동작 그래프에 포함되어 있다. 조사 담당자는 조; 正答choice=Detective 조사 결과 그룹에서 관련 엔터티를 따라가고 동작 그래프의 시간대별 정보를 비교한다.; learning=Detective 조사 결과 그룹으로 연관성 조사하기 / 공통된 엔터티와 행동을 바탕으로 후보를 좁히고 같은 조사에서 관계를 비교할 수 있다.
- pt: question SHA eff7472c29b799bf20fcad56285486cd13d15b5e0a396c42b40430148ee05746; prompt意味=Várias descobertas do GuardDuty ocorreram no mesmo período. A conta de gerenciamento já in; 正答choice=Seguir as entidades relacionadas a partir do grupo de descobertas do Detective e comparar as informa; learning=Investigar relações com grupos de descobertas do Detective / Entidades e comportamentos compartilhados podem restringir os candidatos e ser comparados na mesma i
- zh-CN: question SHA b75b67c219426a7dd55ed95dcc6d7a7f16c873af7ea561703f2f8d0554b91758; prompt意味=多个 GuardDuty 调查发现发生在同一时段。管理账户已事先将目标账户纳入 Detective 行为图。调查人员希望汇总比较与这些调查发现相关的主体和资源，以及同一时段的活动。; 正答choice=从 Detective 调查发现组追踪相关实体，并比较行为图中的分时信息。; learning=使用 Detective 调查发现组调查实体关联 / 可以根据共同实体和行为缩小候选范围，并在同一调查中比较它们之间的关联。
- zh-TW: question SHA f95116c168f5ea257443231813b2cdd13206723198b8e955136cb4032586658e; prompt意味=多項 GuardDuty 調查結果發生在同一時段。管理帳戶先前已將目標帳戶納入 Detective 行為圖。調查人員想要彙整比較與這些調查結果相關的主體和資源，以及同一時段的活動。; 正答choice=從 Detective 調查結果群組追蹤相關實體，並比對行為圖中的時序資訊。; learning=使用 Detective 調查結果群組調查關聯性 / 共同的實體與行為可用來縮小候選範圍，並在同一次調查中比對彼此的關聯。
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

## scs-c03-d2-005

- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/AmazonS3/latest/userguide/RestoringPreviousVersions.html — AWS公式ドキュメント
- 誤答判断・条件変更: A/C/Dはkey変更・証拠削除・delete marker依存。同じkeyで配布しない条件なら復元copyの目的が変わる。
- locale別比較（抜粋は実読した各localeのpromptと正答choiceの意味境界）
- ja: question SHA 4b4d39ac4f669942d51d4788f03ab14658cf509eed20598224aeafd1d16f783d; prompt意味=インシデントでバージョニング有効なS3バケットの配布ファイルが置き換えられた。検証済みの直前バージョンは残っている。クライアントのキー指定を変えずに正しい内容を配り、問題の版も調査; 正答choice=検証済みのバージョンを同じキーにコピーし、新しい現行バージョンとして配る。; learning=バージョンを指定したコピーと現行版の復旧 / 既知の良い内容を現行にしながら、問題のバージョンを非現行版として保持できる。
- en: question SHA eb81e54353653d25992792e2d6439e8b72449bbfff458d6d551253122421cb2c; prompt意味=During an incident, a distribution file in a versioning-enabled S3 bucket was replaced. Th; 正答choice=Copy the verified version to the same key and serve it as the new current version.; learning=Copying a specified version and restoring it as the current version / This makes the known-good content current while retaining the problematic version as a noncurrent ve
- de: question SHA 72c7b1a88569b167fcd14e03888d1ef037c236c4df67fcac626f7408dbbae62a; prompt意味=Während eines Vorfalls wurde eine Verteilerdatei in einem S3-Bucket mit aktivierter Versio; 正答choice=Die verifizierte Version unter denselben Schlüssel kopieren und als neue aktuelle Version bereitstel; learning=Eine angegebene Version kopieren und als aktuelle Version wiederherstellen / So wird der bekanntermaßen korrekte Inhalt zur aktuellen Version, während die problematische Version
- es: question SHA ebb47b05b8cc0c6910d71fbe527cd8b257dd368e8e83d69e6186a69a0fcdd3f1; prompt意味=Durante un incidente, se sustituyó un archivo de distribución de un bucket de S3 con el co; 正答choice=Copiar la versión verificada en la misma clave y servirla como la nueva versión actual.; learning=Copiar una versión especificada y restaurarla como versión actual / Así, el contenido cuya integridad se conoce pasa a ser el actual, mientras que la versión problemáti
- fr: question SHA a68a36cdab66ef0dd6329ef292dbc667608baa6e47d5e189789368066de6139d; prompt意味=Lors d’un incident, un fichier de distribution dans un compartiment S3 avec la gestion des; 正答choice=Copier la version vérifiée sous la même clé et la servir comme nouvelle version actuelle.; learning=Copie d’une version spécifiée et restauration comme version actuelle / Le contenu dont l’intégrité est connue devient actuel, tandis que la version problématique est conse
- it: question SHA 5efab830c92fcfcbf0cdcf15a66496c8ef56374fe31a0df10f966f8d9825c978; prompt意味=Durante un incidente, un file di distribuzione in un bucket S3 con il versioning attivato ; 正答choice=Copiare la versione verificata sulla stessa chiave e fornirla come nuova versione corrente.; learning=Copiare una versione specifica e ripristinarla come versione corrente / In questo modo, il contenuto noto come integro diventa quello corrente, mentre la versione problemat
- ko: question SHA e96ca4c3f76e3cee88be53d5735e13a317f78af25edffe33bc4cf78f2645e656; prompt意味=인시던트 중 버전 관리가 활성화된 S3 버킷의 배포 파일이 교체되었다. 검증된 바로 이전 버전은 남아 있다. 클라이언트가 요청하는 키를 변경하지 않고 올바른 콘텐; 正答choice=검증된 버전을 같은 키로 복사해 새 현재 버전으로 제공한다.; learning=지정된 버전을 복사해 현재 버전으로 복구 / 정상임이 확인된 콘텐츠를 현재 버전으로 만들면서 문제가 된 버전을 이전 버전으로 보존할 수 있다.
- pt: question SHA 22aedec9aafd32323d99ae46d3e19b3fcace7e7470d85e98f615b326ddf1f878; prompt意味=Durante um incidente, um arquivo de distribuição em um bucket do S3 com versionamento habi; 正答choice=Copiar a versão verificada para a mesma chave e servi-la como a nova versão atual.; learning=Copiar uma versão especificada e restaurá-la como versão atual / Isso torna atual o conteúdo conhecido como íntegro e mantém a versão problemática como não atual.
- zh-CN: question SHA f184ec13c636049da0cbfda6f23abfdaaa801476fe0f9385d2cce8c1af125d3a; prompt意味=发生事故时，启用了版本控制的 S3 存储桶中的一个分发文件被替换。已验证的紧邻前一个版本仍然存在。如何在不更改客户端请求的键的情况下提供正确内容，同时保留有问题的版本供调查？; 正答choice=将已验证的版本复制到同一个键，并将其作为新的当前版本提供。; learning=复制指定版本并将其恢复为当前版本 / 这样可以将已知正常的内容设为当前版本，同时将有问题的版本保留为非当前版本。
- zh-TW: question SHA 1d86e38ff351b175ae77fe1e941a55cb95b51daa8083de5827ea2dec9ee2c287; prompt意味=發生事件時，已啟用版本控制的 S3 儲存貯體中的發佈檔案遭到取代。已驗證的緊接前一個版本仍然存在。如何在不變更用戶端要求的金鑰下提供正確內容，同時保留有問題的版本供調查？; 正答choice=將已驗證的版本複製到相同金鑰，並以新的目前版本提供。; learning=複製指定版本並將其復原為目前版本 / 這會讓已知良好的內容成為目前版本，同時將有問題的版本保留為非目前版本。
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

## scs-c03-d2-006

- revision: 1 / 正答: C
- AWS根拠: https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/sec_incident_response_develop_management_plans.html — AWS公式ドキュメント
- 誤答判断・条件変更: A/Bは同じID基盤依存、Dは復旧待ち。通常認証が使える条件なら通常手順書でも足りるが隔離条件ではC。
- locale別比較（抜粋は実読した各localeのpromptと正答choiceの意味境界）
- ja: question SHA 6666c9b0f46a1f3cc46d687648bf7ee0fef17007fe8fc5e0cd4553e72b124c76; prompt意味=セキュリティチームの連絡先、手順書、承認者一覧は、本番と同じIDプロバイダーへ依存する社内システムにある。そのID基盤が隔離されても事故対応を開始できるよう、平常時に何を準備するか; 正答choice=別の認証経路で使える連絡手段とアクセス制限付きの手順書を用意し、通常の認証が使えない条件で訓練する。; learning=対応手順と連絡経路を侵害対象の認証基盤から切り離す / 影響を受けたID基盤に依存せず、必要な人が連絡と承認に必要な情報を取得できることを検証する。
- en: question SHA 773af5a0502b5386f4066223794ed0dfb5dbdd8681264e8f58bd660ed0d303f7; prompt意味=The security team's contact details, runbooks, and approver list are in an internal system; 正答choice=Prepare contact methods usable through a separate authentication path and access-controlled runbooks; learning=Separate response procedures and communication paths from the compromised identity system / This verifies that, without relying on the affected identity provider, the people who need to act ca
- de: question SHA 3e4c9538d01f13e81991166ec3894ef078aeddd9c27ea07d6a1dc1ad16ad8f05; prompt意味=Die Kontaktdaten des Sicherheitsteams, die Runbooks und die Liste der Genehmigenden befind; 正答choice=Kontaktmöglichkeiten über einen separaten Authentifizierungspfad und zugriffsgeschützte Runbooks vor; learning=Reaktionsverfahren und Kommunikationswege vom betroffenen Identitätssystem trennen / So wird überprüft, ob die zuständigen Personen ohne Abhängigkeit vom betroffenen Identitätsanbieter
- es: question SHA e4d9df1bd7c462fa9080362b2d57dafb393d785a966efbd6dd188140fe8773f8; prompt意味=Los datos de contacto del equipo de seguridad, los manuales de procedimientos y la lista d; 正答choice=Preparar medios de contacto accesibles mediante una ruta de autenticación independiente y manuales d; learning=Separar los procedimientos de respuesta y las vías de comunicación del sistema de identidad afectado / Esto permite comprobar que, sin depender del proveedor de identidades afectado, las personas que deb
- fr: question SHA 3288961d6d81e6c819595903144f2a21d1bdb290cd44089b7b410b2478a8a9cf; prompt意味=Les coordonnées de l’équipe de sécurité, ses procédures d’exploitation et la liste des app; 正答choice=Préparer des moyens de contact accessibles par une voie d’authentification distincte et des procédur; learning=Dissocier les procédures de réponse et les voies de communication du système d’identité affecté / Cela permet de vérifier que, sans dépendre du fournisseur d’identité affecté, les personnes qui doiv
- it: question SHA 953ab686962282f412cbc5503c797fc44a06340e1ff333a3d52f7db84aaa6e80; prompt意味=I recapiti del team di sicurezza, le procedure operative e l’elenco degli approvatori si t; 正答choice=Predisporre modalità di contatto accessibili tramite un percorso di autenticazione separato e proced; learning=Separare le procedure di risposta e i canali di comunicazione dal sistema di identità interessato / Ciò verifica che, senza dipendere dal provider di identità interessato, le persone che devono interv
- ko: question SHA 78addfcd39f7f5956a18fa36182728438025bc35dcd9d90f6921b07c86db1b4c; prompt意味=보안 팀의 연락처, 런북, 승인자 목록이 프로덕션과 동일한 자격 증명 공급자에 의존하는 사내 시스템에 있다. 해당 ID 시스템이 격리되어도 사고 대응을 시작할 수; 正答choice=별도의 인증 경로로 사용할 수 있는 연락 수단과 접근 제어된 런북을 준비하고, 일반 인증을 사용할 수 없는 조건에서 훈련한다.; learning=대응 절차와 연락 경로를 영향을 받은 ID 시스템에서 분리 / 영향을 받은 자격 증명 공급자에 의존하지 않고도 조치 담당자가 연락과 승인에 필요한 정보를 얻을 수 있는지 확인한다.
- pt: question SHA c4b6565367d861192330ec157b44259a4b1873012c6fb4e4ed5a325474656024; prompt意味=Os dados de contato da equipe de segurança, os runbooks e a lista de aprovadores estão em ; 正答choice=Preparar meios de contato acessíveis por uma via de autenticação separada e runbooks com acesso cont; learning=Separar os procedimentos de resposta e os canais de comunicação do sistema de identidade afetado / Isso verifica se, sem depender do provedor de identidade afetado, as pessoas que precisam agir conse
- zh-CN: question SHA b33e1dd47c5829025f4908351126a4dbc0417f764937a163d281c6f6c381c102; prompt意味=安全团队的联系方式、运行手册和审批人名单存放在一个依赖于与生产环境相同身份提供商的内部系统中。为了即使该身份系统被隔离，也能开始应对事件，平时应准备什么？; 正答choice=准备可通过独立身份验证路径使用的联系方式和受访问控制的运行手册，并在常规身份验证不可用时进行演练。; learning=使事件响应流程和沟通渠道独立于受影响的身份系统 / 这可以验证：不依赖受影响的身份提供商，需要采取行动的人员也能够获取联系和审批所需的信息。
- zh-TW: question SHA 723d56452ff74ebbc9a88615a29070cc59f208b04e8132001d368d996e6180e9; prompt意味=安全團隊的聯絡資訊、作業手冊及核准者清單，存放在與生產環境相同的身分提供者所依賴的內部系統中。為了即使該身分系統遭隔離也能開始回應事件，平時應準備什麼？; 正答choice=準備可透過獨立身分驗證路徑使用的聯絡方式及受存取控制的作業手冊，並在一般身分驗證無法使用時進行演練。; learning=讓事件回應程序與聯絡管道獨立於受影響的身分系統 / 這可驗證在不依賴受影響的身分提供者時，需要採取行動的人員仍能取得聯絡與核准所需的資訊。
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

## scs-c03-d2-007

- revision: 1 / 正答: B,C,A
- AWS根拠: https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture-cyber-forensics/forensics-account.html — AWS公式ドキュメント
- 誤答判断・条件変更: Dは証拠破壊。停止を先にするとmemory/process証拠を失い、disk snapshotだけが必要な条件なら順序が変わる。
- locale別比較（抜粋は実読した各localeのpromptと正答choiceの意味境界）
- ja: question SHA 8ba6d7600a04ea96e58ab9b45ce0dd610060e6851b8931267dbc971274d47ff1; prompt意味=ネットワーク隔離済みのEC2で、稼働中にしか得られない証拠とディスクの状態を保全する。証拠の保全後はインスタンスを停止できる。最も揮発性の高い証拠を優先し、実施する3つの手順を順に; 正答choice=証拠を取得した記録を確認してから、インスタンスを停止する。; learning=EC2の揮発性データとスナップショットを別々に保全する / スナップショットには含まれない揮発性の証拠を先に採取する。 揮発性の情報を先に取得した後に、ストレージ上の状態を保存する。 停止により揮発性の状態を失うため、必要な証拠を保存してから実施する。
- en: question SHA 8a07bc3c5a176253a62d7e6c7a6ede27e336356de0a4fd02a72d7bf3f41e8779; prompt意味=On a network-isolated EC2 instance, preserve evidence and disk state that are available on; 正答choice=Stop the instance after confirming that evidence acquisition has been recorded.; learning=Preserve EC2 volatile data separately from EBS snapshots / Collect volatile evidence first; it is not included in a snapshot. After acquiring volatile informat
- de: question SHA 91be9e9b2478a3427a139b098a66566f16c4d7204f520d8130a50b4cd700468e; prompt意味=Sichern Sie auf einer vom Netzwerk isolierten EC2-Instanz Beweise und den Festplattenzusta; 正答choice=Die Instanz stoppen, nachdem bestätigt wurde, dass die Beweiserfassung protokolliert wurde.; learning=Flüchtige EC2-Daten getrennt von EBS-Snapshots sichern / Erfassen Sie zuerst die flüchtigen Beweise, die nicht in einem Snapshot enthalten sind. Nachdem die
- es: question SHA f676467ddbed4b2cd5ffb40c7269e83c8614730ed83b1da810ca446378ab9879; prompt意味=En una instancia EC2 aislada de la red, conserva las pruebas y el estado del disco que sol; 正答choice=Detener la instancia después de confirmar que se registró la adquisición de pruebas.; learning=Conservar por separado los datos volátiles de EC2 y las instantáneas de EBS / Recopila primero las pruebas volátiles, que no se incluyen en una instantánea. Después de adquirir l
- fr: question SHA d60e933a892dbfaed0807c7e5a607f2cc2e6a97f8dfc667df6b79e3a3b54338d; prompt意味=Sur une instance EC2 isolée du réseau, préservez les preuves et l’état du disque qui ne pe; 正答choice=Arrêter l’instance après avoir vérifié que l’acquisition des preuves a été consignée.; learning=Préserver séparément les données volatiles de l’EC2 et les instantanés EBS / Recueillez d’abord les preuves volatiles, qui ne sont pas incluses dans un instantané. Après avoir r
- it: question SHA 806522e26c6f3e07976d845d853cc2ae820a1dd233da73c70a65cdb90a6a4009; prompt意味=Su un’istanza EC2 isolata dalla rete, preservare le prove e lo stato del disco che si poss; 正答choice=Arrestare l’istanza dopo aver verificato che l’acquisizione delle prove sia stata registrata.; learning=Preservare separatamente i dati volatili EC2 e gli snapshot EBS / Raccogliere prima le prove volatili, che non sono incluse in uno snapshot. Dopo aver acquisito le in
- ko: question SHA 56cfde43a88ae9ca26a46388f450364058d4ec57a4550bb7cc7c42b7c40f9879; prompt意味=네트워크에서 격리된 EC2에서 실행 중에만 얻을 수 있는 증거와 디스크 상태를 보존한다. 증거를 보존한 뒤에는 인스턴스를 중지할 수 있다. 가장 휘발성 높은 증거; 正答choice=증거 수집 기록을 확인한 후 인스턴스를 중지한다.; learning=EC2 휘발성 데이터와 EBS 스냅샷을 별도로 보존 / 스냅샷에는 포함되지 않는 휘발성 증거를 먼저 수집한다. 휘발성 정보를 먼저 수집한 후 스토리지 상태를 보존한다. 중지하면 휘발성 상태가 손실되므로 필요한 증거를 저장한 후에 수행해
- pt: question SHA d94d99c21dc140038b9a096c3b35ffb54c41e9ccefcde8477204b28c956a9af6; prompt意味=Em uma instância EC2 isolada da rede, preserve as evidências e o estado do disco que só po; 正答choice=Pare a instância após confirmar que a aquisição das evidências foi registrada.; learning=Preservar separadamente os dados voláteis da EC2 e os snapshots do EBS / Colete primeiro as evidências voláteis, que não estão incluídas em um snapshot. Após obter as inform
- zh-CN: question SHA 4b0371089721bc61e1ace3033afae3da2aa0a9f849458d63f34cfcd55bd7cb6f; prompt意味=对于已隔离网络的 EC2 实例，请保全只有在实例运行时才能获取的证据和磁盘状态。证据保全后可以停止实例。优先处理最易挥发的证据，并按顺序选择三个步骤。; 正答choice=确认已记录证据获取情况后，停止实例。; learning=分别保全 EC2 易挥发数据和 EBS 快照 / 应先收集易挥发证据；快照不包含这些信息。获取易挥发信息后，再保全存储上的状态。停止实例会导致易挥发状态丢失，因此应在保存所需证据后再执行。
- zh-TW: question SHA 816cc516b211eb21f8e71d637aae88bb63c2557667b378c245d11624ed3dfcb2; prompt意味=在網路已隔離的 EC2 執行個體上，保全只有在執行個體運作期間才能取得的證據與磁碟狀態。證據保全後即可停止執行個體。請優先處理最易揮發的證據，並依序選出三個步驟。; 正答choice=確認證據擷取已記錄後，停止執行個體。; learning=分別保全 EC2 揮發性資料與 EBS 快照 / 先收集揮發性證據；快照不會包含這些資訊。取得揮發性資訊後，再保全儲存上的狀態。停止會使揮發性狀態遺失，因此應在儲存所需證據後才執行。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|B,C,A|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B,C,A|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B,C,A|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B,C,A|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B,C,A|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B,C,A|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B,C,A|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B,C,A|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B,C,A|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B,C,A|確認済み|PASS|

## scs-c03-d2-008

- revision: 1 / 正答: B,A,C
- AWS根拠: https://docs.aws.amazon.com/security-ir/latest/userguide/detect-and-analyze.html — AWS公式ドキュメント
- 誤答判断・条件変更: Config/CloudTrail/Flow Logsを混同しない。対象が構成変更でなければConfig、通信でなければFlow Logsの対応付けは変わる。
- locale別比較（抜粋は実読した各localeのpromptと正答choiceの意味境界）
- ja: question SHA 9a80cadb6920a4817c9b2fbf277cc12913c8df827141fac2817067119924daa3; prompt意味=不正が疑われる構成変更を調査する。各確認事項について、一次資料として最も直接的なAWS側の記録を対応付ける。各サービスは事前に必要な記録を有効にしている。; 正答choice=AWS Configの構成タイムライン; learning=操作主体、時点別の設定、ネットワーク観測で使う記録の違い / 記録対象のAPI呼び出しについて主体と時刻を確認できる。 各時点の構成アイテムに記録された値を比較できる。 ネットワークインターフェイスの通信をフロー単位で観測する。
- en: question SHA 50d53806d14b895675deae52d90e496554e77a7dc65a7bd09cd23cd78305c879; prompt意味=Investigate a suspected unauthorized configuration change. For each question, match the mo; 正答choice=AWS Config configuration timeline; learning=Different records for actor, configuration over time, and network observations / You can identify the actor and time for a recorded API call. You can compare the values recorded in
- de: question SHA 248d5ba8ea9aab4ff84087ac19662d42ef1e8c921d9d7a0b022de6f74d213985; prompt意味=Untersuchen Sie eine mutmaßlich unbefugte Konfigurationsänderung. Ordnen Sie für jede Prüf; 正答choice=Konfigurationszeitachse von AWS Config; learning=Unterschiedliche Aufzeichnungen für handelnde Akteure, zeitliche Konfigurationen und Netzwerkbeobachtungen / Der Akteur und der Zeitpunkt eines aufgezeichneten API-Aufrufs lassen sich ermitteln. Die in Konfigu
- es: question SHA 73a80ffbef14fc896264d93ca526eebf232c36116b82695abfe0d752a06d6e93; prompt意味=Investiga una presunta modificación de configuración no autorizada. Para cada comprobación; 正答choice=Cronología de configuración de AWS Config; learning=Registros distintos para identificar al actor, la configuración a lo largo del tiempo y las observaciones de red / Se pueden identificar el actor y la hora de una llamada a la API registrada. Se pueden comparar los
- fr: question SHA 85537463fc6ea842fd691de5cee291b62c19dd36e1ae6c1e31c8c9980cb2fdc6; prompt意味=Enquêtez sur une modification de configuration présumée non autorisée. Pour chaque vérific; 正答choice=Chronologie de configuration AWS Config; learning=Différents enregistrements pour identifier l’auteur, la configuration au fil du temps et les observations réseau / Il est possible d’identifier l’entité principale et l’heure d’un appel d’API consigné. Il est possib
- it: question SHA d3d5c10db2d2e9906007d6519f7cf131294b6308c07bf4f9fd6183493784b1de; prompt意味=Indagare su una sospetta modifica non autorizzata della configurazione. Per ogni verifica,; 正答choice=Cronologia della configurazione di AWS Config; learning=Record diversi per identificare chi ha agito, la configurazione nel tempo e le osservazioni di rete / È possibile identificare l’entità principale e l’ora di una chiamata API registrata. È possibile con
- ko: question SHA 9b84b1fe0745c269a94147c5a7c9e400a5114beb1d35fd1f4176a77fc96666e3; prompt意味=무단 구성 변경이 의심되는 사건을 조사한다. 각 확인 사항에 대해 가장 직접적인 AWS 측 기록을 1차 자료로 연결한다. 각 서비스는 필요한 기록이 활성화되도록 ; 正答choice=AWS Config 구성 타임라인; learning=작업 주체, 시점별 구성, 네트워크 관측에 사용하는 서로 다른 기록 / 기록된 API 호출의 주체와 시각을 확인할 수 있다. 서로 다른 시점의 구성 항목에 기록된 값을 비교할 수 있다. 네트워크 인터페이스의 트래픽을 플로 단위로 관찰한다.
- pt: question SHA 6ff9e85b35dac398ec87e428dd19144405d39459a418f0340a08873f1cde6a7c; prompt意味=Investigue uma suspeita de alteração de configuração não autorizada. Para cada verificação; 正答choice=Linha do tempo de configuração do AWS Config; learning=Registros distintos para identificar quem agiu, configurações ao longo do tempo e observações da rede / É possível identificar a entidade principal e o horário de uma chamada de API registrada. É possível
- zh-CN: question SHA 54124c0f828be8400cd4e449fd7b9a10bc835dd4872201ba7eddf12fc1d5bc53; prompt意味=调查疑似未经授权的配置更改。针对每项核查事项，将最直接的 AWS 侧记录匹配为主要资料来源。每项服务都已预先启用必要的记录功能。; 正答choice=AWS Config 配置时间线; learning=用于了解操作主体、各时间点的配置和网络活动的不同记录 / 可以查看已记录 API 调用的主体和时间。可以比较不同时间点的配置项中记录的值。可以按流的粒度观察网络接口上的流量。
- zh-TW: question SHA 9fa5d6e9628df25ba4dbe812a5e785475582657f28611c11d1ba3a189cca6848; prompt意味=調查疑似未經授權的組態變更。針對每項查核事項，配對最直接的 AWS 端記錄作為主要資料來源。各服務都已預先啟用所需的記錄功能。; 正答choice=AWS Config 組態時間軸; learning=分別用於操作主體、各時點的組態和網路觀測的記錄 / 可以確認已記錄 API 呼叫的主體和時間。可以比較組態項目在不同時間點記錄的值。可在流程層級觀察網路介面上的流量。
|locale|prompt|choices|explanation|answer|learning|判定|
|---|---|---|---|---|---|---|
|ja|確認済み|確認済み|確認済み|B,A,C|確認済み|PASS|
|en|確認済み|確認済み|確認済み|B,A,C|確認済み|PASS|
|de|確認済み|確認済み|確認済み|B,A,C|確認済み|PASS|
|es|確認済み|確認済み|確認済み|B,A,C|確認済み|PASS|
|fr|確認済み|確認済み|確認済み|B,A,C|確認済み|PASS|
|it|確認済み|確認済み|確認済み|B,A,C|確認済み|PASS|
|ko|確認済み|確認済み|確認済み|B,A,C|確認済み|PASS|
|pt|確認済み|確認済み|確認済み|B,A,C|確認済み|PASS|
|zh-CN|確認済み|確認済み|確認済み|B,A,C|確認済み|PASS|
|zh-TW|確認済み|確認済み|確認済み|B,A,C|確認済み|PASS|

## scs-c03-practice-10

- revision: 2 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_revoke-sessions.html — AWS公式ドキュメント
- 誤答判断・条件変更: A/C/Dは新規session例外・trust policy・最大期間短縮を誤認。全sessionを拒否する条件ならrevoke時刻条件が変わる。
- locale別比較（抜粋は実読した各localeのpromptと正答choiceの意味境界）
- ja: question SHA 4651b94d32f8ea91c85d5b7bac9671347259277cceb35a18ce89bb74d40d54f8; prompt意味=運用ロールの一時認証情報が露出した。新規セッションの入口は既に確認し、正規の担当者だけが再接続できる。発行済みのセッションを期限まで残さず拒否し、対応開始後に正規に発行したセッショ; 正答choice=ロールのアクティブセッションを取り消し、指定時刻より前に発行されたセッションの要求へ明示的Denyを適用する。; learning=aws:TokenIssueTimeに基づく既発行セッションの失効 / 既発行の一時認証情報に対する許可の評価を変更し、指定時刻より後の新規セッションは対象外にできる。
- en: question SHA a219b82429177f7dceacc93f51023f9dc01d61c046cceb3d9f2ef0388280b957; prompt意味=Temporary credentials for an operations role have been exposed. The entry point for new se; 正答choice=Revoke the role’s active sessions and apply an explicit Deny to requests from sessions issued before; learning=Revoking already-issued sessions based on aws:TokenIssueTime / This changes the authorization evaluation for already-issued temporary credentials and can exclude n
- de: question SHA efa070c93d24692ce62db45ddd0ae9d2dbb8903c854836d0fb2335b9529ac0b0; prompt意味=Temporäre Anmeldeinformationen für eine Betriebsrolle wurden offengelegt. Der Einstiegspun; 正答choice=Die aktiven Sitzungen der Rolle widerrufen und Anfragen von Sitzungen, die vor einem angegebenen Zei; learning=Bereits ausgestellte Sitzungen anhand von aws:TokenIssueTime widerrufen / Dadurch wird die Berechtigungsprüfung für bereits ausgestellte temporäre Anmeldeinformationen geände
- es: question SHA 31ec8b4be1232442170038fc3c4519ac0f35897d47e6200daf93f61fd29cc1c9; prompt意味=Se han expuesto credenciales temporales de un rol operativo. El punto de entrada para las ; 正答choice=Revocar las sesiones activas del rol y aplicar un Deny explícito a las solicitudes de las sesiones e; learning=Revocar sesiones ya emitidas según aws:TokenIssueTime / Esto cambia la evaluación de permisos de las credenciales temporales ya emitidas y permite excluir l
- fr: question SHA 3bacf053f247ee41b68e65b28f82a74007ce8e517b96f4b40ab96dcc32f225c9; prompt意味=Les informations d’identification temporaires d’un rôle d’exploitation ont été exposées. L; 正答choice=Révoquer les sessions actives du rôle et appliquer un Deny explicite aux requêtes des sessions émise; learning=Révoquer les sessions déjà émises en fonction de aws:TokenIssueTime / Cela modifie l’évaluation des autorisations pour les informations d’identification temporaires déjà
- it: question SHA 05a3d58a2c9f3ed455ecd32c5bb3cbf7466bd9bf7be507f1d74e37a48fc5c39e; prompt意味=Le credenziali temporanee di un ruolo operativo sono state esposte. Il punto di ingresso p; 正答choice=Revocare le sessioni attive del ruolo e applicare un Deny esplicito alle richieste delle sessioni em; learning=Revocare le sessioni già emesse in base a aws:TokenIssueTime / Questo modifica la valutazione delle autorizzazioni per le credenziali temporanee già emesse e conse
- ko: question SHA d19392d0257ed973f8003a03f40990180c831dff1db25ba4dd0e04ca08bf5ca4; prompt意味=운영 역할의 임시 자격 증명이 노출되었습니다. 새 세션의 진입 지점은 이미 보호되었고, 승인된 담당자만 다시 연결할 수 있습니다. 이미 발급된 세션은 만료될 때까; 正答choice=역할의 활성 세션을 취소하고, 지정한 시각 이전에 발급된 세션의 요청에 명시적 Deny를 적용합니다.; learning=aws:TokenIssueTime을 기준으로 이미 발급된 세션 취소 / 이미 발급된 임시 자격 증명에 대한 권한 평가를 변경하고, 지정한 시각 이후에 발급된 새 세션은 제외할 수 있습니다.
- pt: question SHA f64903115d4c0f8837602434bf6b349399cc5c080324db4d407636e3bc97b280; prompt意味=Credenciais temporárias de uma função operacional foram expostas. O ponto de entrada para ; 正答choice=Revogar as sessões ativas da função e aplicar um Deny explícito às solicitações de sessões emitidas ; learning=Revogar sessões já emitidas com base em aws:TokenIssueTime / Isso altera a avaliação de autorização das credenciais temporárias já emitidas e permite excluir as
- zh-CN: question SHA 178b4c52ea7f0d7249093e33c09063db1500c67df4d8db141ae42c15f67c4c90; prompt意味=运维角色的临时凭证已泄露。新会话的入口已经得到保护，只有获准的人员才能重新连接。你需要立即拒绝已签发的会话，无需等到它们过期，同时允许在响应开始后合法签发的会话继续使用。应如何处理; 正答choice=撤销该角色的活动会话，并对指定时间之前签发的会话请求应用显式 Deny。; learning=根据 aws:TokenIssueTime 撤销已签发的会话 / 这会改变对已签发临时凭证的授权评估，并可将指定时间之后签发的新会话排除在外。
- zh-TW: question SHA 3cdf1c37ef11a982f88f0f0273a19d803785620af0cd101b7edf8b438f7c170f; prompt意味=營運角色的臨時憑證已外洩。新工作階段的入口已受到保護，只有獲授權的人員才能重新連線。您必須立即拒絕已簽發的工作階段，無須等到憑證到期，同時允許在開始回應後合法簽發的工作階段繼續使用; 正答choice=撤銷該角色的作用中工作階段，並對指定時間之前簽發的工作階段要求套用明確的 Deny。; learning=根據 aws:TokenIssueTime 撤銷已簽發的工作階段 / 這會改變對已簽發臨時憑證的授權評估，並可排除指定時間之後簽發的新工作階段。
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

## scs-c03-d3-001

- revision: 1 / 正答: B
- AWS根拠: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html — AWS公式ドキュメント
- 誤答判断・条件変更: A/C/Dはwebsite endpoint/OAC非対応、公開維持、viewer HTTPSのみ。S3 website redirectが必要な条件ならREST+OAC構成の要件が変わる。
- locale別比較（抜粋は実読した各localeのpromptと正答choiceの意味境界）
- ja: question SHA 953e5394aee46229d20a2b0cd0a833247349f811491c18140ea752081f7bdad0; prompt意味=S3のウェブサイトエンドポイントをCloudFrontのオリジンにしている。セキュリティ要件でS3のパブリックアクセスを遮断し、閲覧者には引き続き静的HTMLをCloudFront; 正答choice=S3 RESTエンドポイントへ切り替え、OACを設定して対象ディストリビューションからの読み取りをバケットポリシーで許可する。; learning=S3 RESTオリジン、OAC署名、ディストリビューション条件 / 署名付きのCloudFrontリクエストだけにアクセスを絞れる。S3のウェブサイトエンドポイントはOACを使用できない。
- en: question SHA 7d5284e049c62e10625f9e91bb93934b2aabc2762149262e17134894c010811c; prompt意味=An S3 website endpoint is configured as the CloudFront origin. A security requirement call; 正答choice=Switch to the S3 REST endpoint, configure OAC, and use the bucket policy to allow reads from the spe; learning=S3 REST origin, OAC signing, and distribution restrictions / Access can be restricted to signed CloudFront requests. OAC cannot be used with an S3 website endpoi
- de: question SHA 39f1fac815cec4758b73ca952d6fc820fd2ed207fda0c5e5b419cf7866a56809; prompt意味=Ein S3-Website-Endpunkt ist als CloudFront-Ursprung konfiguriert. Aus Sicherheitsgründen m; 正答choice=Zum S3-REST-Endpunkt wechseln, OAC konfigurieren und Lesezugriffe der angegebenen Distribution durch; learning=S3-REST-Ursprung, OAC-Signatur und Distributionsbeschränkungen / Der Zugriff lässt sich auf signierte CloudFront-Anfragen beschränken. OAC kann nicht mit einem S3-We
- es: question SHA 9b2c7b4298f4cd29d3a640ed62f88567288fa16a4650887bbf6c9a065b632cc2; prompt意味=Un punto de conexión de sitio web de S3 está configurado como origen de CloudFront. Un req; 正答choice=Cambiar al punto de conexión REST de S3, configurar OAC y permitir, mediante la política del bucket,; learning=Origen REST de S3, firma de OAC y restricciones de la distribución / El acceso puede limitarse a solicitudes firmadas de CloudFront. OAC no se puede usar con un punto de
- fr: question SHA 3cec3f9372895c2add93f98042290a1cb64ae41b40418ddafd77284bc9cdffef; prompt意味=Un point de terminaison de site web S3 est configuré comme origine de CloudFront. Une exig; 正答choice=Passer au point de terminaison REST S3, configurer OAC et autoriser les lectures de la distribution ; learning=Origine REST S3, signature OAC et restrictions de distribution / L’accès peut être limité aux requêtes CloudFront signées. OAC ne peut pas être utilisé avec un point
- it: question SHA 65bc66cd0cd9185e49f47f35274ece0ea4a24c35e5064a64b10989752fbe9bd9; prompt意味=Un endpoint del sito web S3 è configurato come origine di CloudFront. Un requisito di sicu; 正答choice=Passare all’endpoint REST di S3, configurare OAC e autorizzare tramite la policy del bucket le lettu; learning=Origine REST S3, firma OAC e restrizioni della distribuzione / È possibile limitare l’accesso alle richieste CloudFront firmate. OAC non può essere usato con un en
- ko: question SHA 249548356b7284f962afa2f7aa606490bc5ea7185e69cc2a73ea5af3d2c0ed87; prompt意味=CloudFront 오리진으로 S3 웹 사이트 엔드포인트를 사용하고 있습니다. 보안 요구 사항에 따라 S3 퍼블릭 액세스를 차단하면서도 CloudFront를 통해; 正答choice=S3 REST 엔드포인트로 전환하고 OAC를 구성한 뒤, 버킷 정책으로 지정된 배포의 읽기 요청을 허용합니다.; learning=S3 REST 오리진, OAC 서명 및 배포 제한 / 서명된 CloudFront 요청만 허용할 수 있습니다. S3 웹 사이트 엔드포인트에는 OAC를 사용할 수 없습니다.
- pt: question SHA 568a502ae42e961420d2317e0a2f732b36777b71742783acd8e95a4508ffc8a3; prompt意味=Um endpoint de site do S3 está configurado como origem do CloudFront. Um requisito de segu; 正答choice=Mudar para o endpoint REST do S3, configurar o OAC e permitir, na política do bucket, leituras da di; learning=Origem REST do S3, assinatura do OAC e restrições da distribuição / É possível restringir o acesso a solicitações assinadas do CloudFront. O OAC não pode ser usado com
- zh-CN: question SHA b99d4f7cb4cda8dfc35a2f7df5100d6964690349f89fbd4dc57d1c8e66748175; prompt意味=CloudFront 的源站配置为 S3 网站端点。安全要求规定要阻止 S3 公共访问，同时继续通过 CloudFront 向查看者分发静态 HTML。无需使用 S3 网站专有的重; 正答choice=切换到 S3 REST 端点，配置 OAC，并通过存储桶策略允许指定分配的读取请求。; learning=S3 REST 源站、OAC 签名和分配限制 / 可以将访问限制为经过签名的 CloudFront 请求。S3 网站端点不支持 OAC。
- zh-TW: question SHA 7ba9f44a97ca6b4410e964ff692f97e81dc28097176d89b51064160d81cbcab2; prompt意味=CloudFront 的來源設定為 S3 網站端點。安全要求規定要封鎖 S3 公開存取，同時繼續透過 CloudFront 向檢視者傳遞靜態 HTML。無須使用 S3 網站專屬的重; 正答choice=改用 S3 REST 端點、設定 OAC，並透過儲存貯體政策允許指定發佈項目的讀取要求。; learning=S3 REST 來源、OAC 簽署與發佈項目限制 / 可將存取範圍限制為已簽署的 CloudFront 要求。S3 網站端點不支援 OAC。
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

問いかけと選択数の表現を再確認した。複数選択で重複指示を削った箇所は、残した問いで2つ選ぶと分かる。 対象は scs-c03-practice-10。 設問ID、版、選択肢、正答、理由、解説は改訂前と一致。ファイル識別値は改訂後の問題集に対応する。
