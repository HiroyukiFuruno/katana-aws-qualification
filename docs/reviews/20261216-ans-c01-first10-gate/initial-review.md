# ANS-C01 mock-2026-11 first10 self audit

- reviewer: /root/recovery_audit
- repository: /Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215
- branch: release/scs-saa-aif-audit-20261216
- scope: current Japanese asset plus 9 translations; prompt, all choices/explanations, correct, learning read per ID/locale

## Asset SHA-256
- ja: 344a244187590a6913ceb1fe312ac2808eee894b4bc6a3b6732c87a7dc73dfec
- en: 98a45464b1cc0527c9aa8faeb0eb9b30c6b71ef97efe1534ededdf3c479047ea
- de: 6b10e45fe0fcbc38e855e7877e19797cb58ebc9cd95a196d2ae57e89869cf472
- es: fdf4c5750f7644871da4e99e9778a9abb9677dbac932faa1c7aef48174fce01b
- fr: c652c96815ba85d45a9edd6777cb22c405cc3e5152937a7015df0dd7d0e3c5d1
- it: 69c6473ce0243cc190114c3401e019421d1190e401d9628a13d13b7372fc5393
- ko: f0e1c8e886acf2436ccf0bdb4e17a6036a866386070d90cdb2f8a9c4857ae8fe
- pt: 0cad4bdf36c32a6b871cbec424c277146477bc354bb02678a64c7da6660f5e03
- zh-CN: 0fce30271a694dd07f6cfa522570d13024d93574c5cac8f23343cd9494a580ce
- zh-TW: 159f6035917daacc6289474a0da5d4b80768c7929f1b5e27c7ff79c7c8d1074f

## ans-c01-practice-01@2 (correct D)

### ja
- title: プライベートDNSの問い合わせ方向
- prompt: 専用線でつながった拠点のDNS利用者が、共有VPCに関連付けたRoute 53プライベートホストゾーンを引く。公開DNSは利用せず、共有VPCに障害分離されたDNS入口を設けて条件付きで転送したい。
- choices: A=Resolverアウトバウンドエンドポイントを使うだけ [VPC起点で外部DNSに問い合わせる方向を扱う。] / B=NATゲートウェイからDNSを受ける [NATはプライベートホストゾーンのResolver入口にはならない。] / C=VPC内の予約済みDNSアドレスへ拠点から直接転送する [オンプレミス側からの名前解決はResolverエンドポイントで受ける。] / D=Resolverインバウンドエンドポイントを使う [オンプレミス側のDNSがVPC側へ条件付き転送できる。]
- correct: D
- learning.reason: オンプレミス側のDNSがVPC側へ条件付き転送できる。
- learning.concept: 方向はVPCのResolverを基準に区別する。セキュリティグループと経路の両方を確認する。
### en
- title: Direction of Private DNS Queries
- prompt: DNS users at a site connected by a dedicated connection need to resolve a Route 53 private hosted zone associated with a shared VPC. They must not use public DNS and want a fault-isolated DNS entry point in the shared VPC for conditional forwarding. What should they use?
- choices: A=Use only a Resolver outbound endpoint [This handles the direction of queries from the VPC to external DNS.] / B=Receive DNS queries through a NAT gateway [A NAT gateway cannot serve as a Resolver entry point for a private hosted zone.] / C=Forward directly from the site to the reserved DNS address in the VPC [Name resolution from on-premises must be received by a Resolver endpoint.] / D=Use a Resolver inbound endpoint [The DNS service on the on-premises side can conditionally forward queries to the VPC.]
- correct: D
- learning.reason: The on-premises DNS service can conditionally forward queries to the VPC.
- learning.concept: Distinguish the direction by using the VPC Resolver as the reference point. Check both security groups and routing.
### de
- title: Richtung privater DNS-Abfragen
- prompt: DNS-Benutzer an einem über eine dedizierte Verbindung angebundenen Standort müssen eine mit einer gemeinsam genutzten VPC verknüpfte private Route-53-gehostete Zone auflösen. Sie dürfen kein öffentliches DNS verwenden und möchten in der gemeinsam genutzten VPC einen gegen Ausfälle isolierten DNS-Einstiegspunkt für bedingte Weiterleitungen einrichten. Was sollte verwendet werden?
- choices: A=Nur einen ausgehenden Resolver-Endpunkt verwenden [Damit wird die Richtung von Abfragen aus der VPC zu einem externen DNS verarbeitet.] / B=DNS-Abfragen über ein NAT-Gateway empfangen [Ein NAT-Gateway kann nicht als Resolver-Einstiegspunkt für eine private gehostete Zone dienen.] / C=Vom Standort direkt an die reservierte DNS-Adresse in der VPC weiterleiten [Die Namensauflösung aus der lokalen Umgebung muss von einem Resolver-Endpunkt empfangen werden.] / D=Einen eingehenden Resolver-Endpunkt verwenden [Der DNS-Dienst auf der lokalen Seite kann Abfragen bedingt an die VPC weiterleiten.]
- correct: D
- learning.reason: Der DNS-Dienst auf der lokalen Seite kann Abfragen bedingt an die VPC weiterleiten.
- learning.concept: Unterscheiden Sie die Richtung anhand des VPC-Resolvers. Prüfen Sie sowohl Sicherheitsgruppen als auch Routing.
### es
- title: Dirección de las consultas de DNS privado
- prompt: Los usuarios de DNS de un sitio conectado mediante una conexión dedicada deben resolver una zona alojada privada de Route 53 asociada a una VPC compartida. No deben usar DNS público y quieren establecer en la VPC compartida un punto de entrada de DNS con aislamiento de fallos para el reenvío condicional. ¿Qué se debe usar?
- choices: A=Usar únicamente un punto de conexión de salida de Resolver [Esto gestiona la dirección de las consultas desde la VPC hacia un DNS externo.] / B=Recibir consultas DNS mediante una gateway NAT [Una gateway NAT no puede actuar como punto de entrada de Resolver para una zona alojada privada.] / C=Reenviar directamente desde el sitio a la dirección DNS reservada de la VPC [La resolución de nombres iniciada desde el entorno local debe ser recibida por un punto de conexión de Resolver.] / D=Usar un punto de conexión de entrada de Resolver [El DNS del entorno local puede reenviar condicionalmente las consultas a la VPC.]
- correct: D
- learning.reason: El DNS del entorno local puede reenviar condicionalmente las consultas a la VPC.
- learning.concept: Distinga la dirección tomando como referencia el Resolver de la VPC. Compruebe tanto los grupos de seguridad como el enrutamiento.
### fr
- title: Sens des requêtes DNS privées
- prompt: Les utilisateurs DNS d’un site relié par une connexion dédiée doivent résoudre une zone hébergée privée Route 53 associée à un VPC partagé. Ils ne doivent pas utiliser le DNS public et souhaitent mettre en place dans le VPC partagé un point d’entrée DNS avec isolation des pannes pour le transfert conditionnel. Que faut-il utiliser ?
- choices: A=Utiliser uniquement un point de terminaison sortant Resolver [Cela traite le sens des requêtes provenant du VPC vers un DNS externe.] / B=Recevoir les requêtes DNS via une passerelle NAT [Une passerelle NAT ne peut pas servir de point d’entrée Resolver pour une zone hébergée privée.] / C=Transférer directement depuis le site vers l’adresse DNS réservée dans le VPC [La résolution de noms provenant de l’environnement sur site doit être reçue par un point de terminaison Resolver.] / D=Utiliser un point de terminaison entrant Resolver [Le DNS sur site peut transférer les requêtes de manière conditionnelle vers le VPC.]
- correct: D
- learning.reason: Le DNS sur site peut transférer les requêtes de manière conditionnelle vers le VPC.
- learning.concept: Distinguez le sens en prenant le Resolver du VPC comme référence. Vérifiez à la fois les groupes de sécurité et le routage.
### it
- title: Direzione delle query DNS private
- prompt: Gli utenti DNS di un sito collegato tramite una connessione dedicata devono risolvere una zona ospitata privata di Route 53 associata a una VPC condivisa. Non devono usare il DNS pubblico e vogliono configurare nella VPC condivisa un punto di ingresso DNS con isolamento dai guasti per l'inoltro condizionale. Che cosa è necessario utilizzare?
- choices: A=Usare solo un endpoint in uscita di Resolver [Gestisce la direzione delle query dalla VPC verso un DNS esterno.] / B=Ricevere le query DNS tramite un gateway NAT [Un gateway NAT non può fungere da punto di ingresso di Resolver per una zona ospitata privata.] / C=Inoltrare direttamente dal sito all'indirizzo DNS riservato nella VPC [La risoluzione dei nomi proveniente dall'ambiente on-premises deve essere ricevuta da un endpoint di Resolver.] / D=Usare un endpoint in ingresso di Resolver [Il DNS dell'ambiente on-premises può inoltrare condizionalmente le query alla VPC.]
- correct: D
- learning.reason: Il DNS dell'ambiente on-premises può inoltrare condizionalmente le query alla VPC.
- learning.concept: Distinguere la direzione prendendo come riferimento Resolver della VPC. Verificare sia i gruppi di sicurezza sia il routing.
### ko
- title: 프라이빗 DNS 쿼리 방향
- prompt: 전용 연결로 연결된 사이트의 DNS 사용자가 공유 VPC에 연결된 Route 53 프라이빗 호스팅 영역을 조회해야 한다. 퍼블릭 DNS는 사용하지 않고, 공유 VPC에 장애가 격리된 DNS 진입점을 마련하여 조건부 전달을 수행하려고 한다. 무엇을 사용해야 하는가?
- choices: A=Resolver 아웃바운드 엔드포인트만 사용 [VPC에서 외부 DNS로 쿼리를 보내는 방향을 처리한다.] / B=NAT 게이트웨이에서 DNS 쿼리 수신 [NAT 게이트웨이는 프라이빗 호스팅 영역의 Resolver 진입점이 될 수 없다.] / C=사이트에서 VPC의 예약된 DNS 주소로 직접 전달 [온프레미스에서 시작하는 이름 확인은 Resolver 엔드포인트가 수신해야 한다.] / D=Resolver 인바운드 엔드포인트 사용 [온프레미스 측 DNS가 VPC로 쿼리를 조건부 전달할 수 있다.]
- correct: D
- learning.reason: 온프레미스 측 DNS가 VPC로 쿼리를 조건부 전달할 수 있다.
- learning.concept: VPC의 Resolver를 기준으로 방향을 구분한다. 보안 그룹과 라우팅을 모두 확인한다.
### pt
- title: Direção das consultas de DNS privado
- prompt: Os usuários de DNS de um site conectado por uma conexão dedicada precisam resolver uma zona hospedada privada do Route 53 associada a uma VPC compartilhada. Eles não usarão DNS público e querem estabelecer um ponto de entrada de DNS com isolamento de falhas na VPC compartilhada para encaminhamento condicional. O que deve ser usado?
- choices: A=Usar somente um endpoint de saída do Resolver [Isso trata da direção das consultas originadas na VPC para um DNS externo.] / B=Receber consultas de DNS por um gateway NAT [Um gateway NAT não pode ser o ponto de entrada do Resolver para uma zona hospedada privada.] / C=Encaminhar diretamente do site para o endereço DNS reservado na VPC [A resolução de nomes originada no ambiente local deve ser recebida por um endpoint do Resolver.] / D=Usar um endpoint de entrada do Resolver [O DNS do ambiente local pode encaminhar condicionalmente as consultas para a VPC.]
- correct: D
- learning.reason: O DNS do ambiente local pode encaminhar condicionalmente as consultas para a VPC.
- learning.concept: Diferencie a direção usando o Resolver da VPC como referência. Verifique os grupos de segurança e as rotas.
### zh-CN
- title: 私有 DNS 查询方向
- prompt: 通过专用连接与网络互连的站点中的 DNS 用户需要解析与共享 VPC 关联的 Route 53 私有托管区域。他们不能使用公共 DNS，并希望在共享 VPC 中设置一个具备故障隔离能力的 DNS 入口，以执行条件转发。应使用什么？
- choices: A=仅使用 Resolver 出站端点 [这用于处理从 VPC 向外部 DNS 发起查询的方向。] / B=通过 NAT 网关接收 DNS 查询 [NAT 网关不能作为私有托管区域的 Resolver 入口。] / C=从站点直接转发到 VPC 中预留的 DNS 地址 [来自本地网络的名称解析必须由 Resolver 端点接收。] / D=使用 Resolver 入站端点 [本地网络一侧的 DNS 可以有条件地将查询转发到 VPC。]
- correct: D
- learning.reason: 本地网络一侧的 DNS 可以有条件地将查询转发到 VPC。
- learning.concept: 以 VPC 的 Resolver 为基准区分方向。同时检查安全组和路由。
### zh-TW
- title: 私有 DNS 查詢方向
- prompt: 透過專線連接的站點 DNS 使用者需要解析與共享 VPC 關聯的 Route 53 私有託管區域。他們不使用公有 DNS，並希望在共享 VPC 中設置具備故障隔離能力的 DNS 入口，以進行條件式轉送。應使用什麼？
- choices: A=僅使用 Resolver 出站端點 [這處理從 VPC 向外部 DNS 發出查詢的方向。] / B=從 NAT 閘道接收 DNS 查詢 [NAT 閘道不能作為私有託管區域的 Resolver 入口。] / C=從站點直接轉送到 VPC 中預留的 DNS 位址 [來自內部部署環境的名稱解析必須由 Resolver 端點接收。] / D=使用 Resolver 入站端點 [內部部署環境一側的 DNS 可以將查詢條件式轉送至 VPC。]
- correct: D
- learning.reason: 內部部署環境一側的 DNS 可以將查詢條件式轉送至 VPC。
- learning.concept: 以 VPC 的 Resolver 為基準區分方向。同時檢查安全群組和路由。

## ans-c01-practice-02@2 (correct B)

### ja
- title: セグメント分離
- prompt: 同じTransit Gatewayで本番、開発、共通基盤を接続する。本番と開発は共通基盤への戻り経路を確保し、双方の直接経路は持たせない。アタッチメントごとに適用する経路を分離するにはどうするか。
- choices: A=全VPCを本番VPCへ個別ピアリングする [本番への直接接続を増やし、共通サービスに限定したTGWの経路制御を行わない。] / B=別のTGWルートテーブルを関連付け、必要な経路だけを伝播・登録する [送信元アタッチメントごとの到達範囲を制御できる。] / C=全アタッチメントを同一テーブルへ関連付けて全経路を伝播する [開発と本番の間にも経路を作る構成になる。] / D=全経路を一つのルートテーブルへ伝播し、共通基盤VPCのACLだけで制御する [スポーク間は共通基盤VPCを通らないためACLで分離できない。]
- correct: B
- learning.reason: 送信元アタッチメントごとの到達範囲を制御できる。
- learning.concept: 関連付けは入力したトラフィックの参照先を決め、伝播はテーブルに経路を登録する。
### en
- title: Segment Isolation
- prompt: A production environment, a development environment, and shared infrastructure are connected through the same Transit Gateway. Production and development must each have a return path to the shared infrastructure, but they must not have direct paths to each other. How should you isolate the routes applied to each attachment?
- choices: A=Create individual peering connections from all VPCs to the production VPC [This adds direct connections to production and does not use TGW route control limited to shared services.] / B=Associate different TGW route tables and propagate or register only the required routes [This controls the reachable destinations for each source attachment.] / C=Associate all attachments with the same table and propagate all routes [This would also create routes between development and production.] / D=Propagate all routes to one route table and control access only with the shared infrastructure VPC's ACLs [Spoke-to-spoke traffic does not pass through the shared infrastructure VPC, so ACLs cannot provide the required isolation.]
- correct: B
- learning.reason: This controls the reachable destinations for each source attachment.
- learning.concept: An association determines which table incoming traffic uses for route lookup, while propagation registers routes in a table.
### de
- title: Segmentisolierung
- prompt: Eine Produktionsumgebung, eine Entwicklungsumgebung und eine gemeinsame Infrastruktur sind mit demselben Transit Gateway verbunden. Produktion und Entwicklung müssen jeweils einen Rückweg zur gemeinsamen Infrastruktur haben, dürfen aber keine direkten Wege zueinander haben. Wie lassen sich die auf die einzelnen Attachments angewendeten Routen isolieren?
- choices: A=Alle VPCs einzeln mit der Produktions-VPC peeren [Dadurch werden direkte Verbindungen zur Produktion erweitert, ohne die auf gemeinsam genutzte Services beschränkte TGW-Routensteuerung zu verwenden.] / B=Unterschiedliche TGW-Routingtabellen verknüpfen und nur die erforderlichen Routen propagieren oder registrieren [Damit lässt sich der erreichbare Bereich für jedes Quell-Attachment steuern.] / C=Alle Attachments mit derselben Tabelle verknüpfen und alle Routen propagieren [Dadurch würden auch Routen zwischen Entwicklung und Produktion entstehen.] / D=Alle Routen in eine Routingtabelle propagieren und ausschließlich mit den ACLs der gemeinsamen Infrastruktur-VPC steuern [Datenverkehr zwischen Spokes durchläuft die gemeinsame Infrastruktur-VPC nicht, daher können ACLs die erforderliche Isolierung nicht bereitstellen.]
- correct: B
- learning.reason: Damit lässt sich der erreichbare Bereich für jedes Quell-Attachment steuern.
- learning.concept: Die Zuordnung bestimmt, welche Tabelle eingehender Datenverkehr für die Routensuche verwendet; die Propagierung registriert Routen in einer Tabelle.
### es
- title: Aislamiento de segmentos
- prompt: La producción, el desarrollo y la infraestructura compartida están conectados mediante el mismo Transit Gateway. La producción y el desarrollo deben tener cada uno una ruta de retorno a la infraestructura compartida, pero no deben tener rutas directas entre sí. ¿Cómo se deben aislar las rutas aplicadas a cada conexión?
- choices: A=Conectar mediante peering cada VPC con la VPC de producción [Esto aumenta las conexiones directas con producción y no utiliza el control de rutas de TGW limitado a los servicios compartidos.] / B=Asociar tablas de enrutamiento de TGW diferentes y propagar o registrar solo las rutas necesarias [Esto permite controlar el alcance accesible desde cada conexión de origen.] / C=Asociar todas las conexiones a la misma tabla y propagar todas las rutas [Esta configuración también crearía rutas entre desarrollo y producción.] / D=Propagar todas las rutas a una tabla de enrutamiento y controlar el acceso únicamente con las ACL de la VPC de infraestructura compartida [El tráfico entre spokes no pasa por la VPC de infraestructura compartida, por lo que las ACL no pueden proporcionar el aislamiento requerido.]
- correct: B
- learning.reason: Esto permite controlar el alcance accesible desde cada conexión de origen.
- learning.concept: La asociación determina la tabla que consulta el tráfico entrante, mientras que la propagación registra las rutas en una tabla.
### fr
- title: Isolation des segments
- prompt: La production, le développement et l’infrastructure commune sont connectés au même Transit Gateway. La production et le développement doivent chacun disposer d’un chemin de retour vers l’infrastructure commune, sans avoir de chemin direct l’un vers l’autre. Comment isoler les routes appliquées à chaque attachement ?
- choices: A=Créer un peering individuel entre tous les VPC et le VPC de production [Cela multiplie les connexions directes vers la production et n’utilise pas le contrôle de routage du TGW limité aux services communs.] / B=Associer des tables de routage TGW différentes et ne propager ou n’enregistrer que les routes nécessaires [Cela permet de contrôler la portée accessible depuis chaque attachement source.] / C=Associer tous les attachements à la même table et propager toutes les routes [Cette configuration créerait également des routes entre le développement et la production.] / D=Propager toutes les routes dans une seule table de routage et contrôler l’accès uniquement avec les ACL du VPC d’infrastructure commune [Le trafic entre spokes ne traverse pas le VPC d’infrastructure commune ; les ACL ne peuvent donc pas assurer l’isolation requise.]
- correct: B
- learning.reason: Cela permet de contrôler la portée accessible depuis chaque attachement source.
- learning.concept: L’association détermine la table consultée par le trafic entrant, tandis que la propagation enregistre les routes dans une table.
### it
- title: Isolamento dei segmenti
- prompt: La produzione, lo sviluppo e l'infrastruttura condivisa sono collegati allo stesso Transit Gateway. La produzione e lo sviluppo devono avere ciascuno un percorso di ritorno verso l'infrastruttura condivisa, ma non devono avere percorsi diretti tra loro. Come si devono isolare le route applicate a ciascun collegamento?
- choices: A=Creare un peering individuale tra tutte le VPC e la VPC di produzione [Questo aumenta le connessioni dirette verso la produzione e non utilizza il controllo delle route del TGW limitato ai servizi condivisi.] / B=Associare tabelle di routing TGW diverse e propagare o registrare solo le route necessarie [Ciò consente di controllare l'ambito raggiungibile da ciascun collegamento di origine.] / C=Associare tutti i collegamenti alla stessa tabella e propagare tutte le route [Questa configurazione creerebbe anche route tra sviluppo e produzione.] / D=Propagare tutte le route in una tabella di routing e controllare l'accesso solo con le ACL della VPC dell'infrastruttura condivisa [Il traffico tra gli spoke non passa dalla VPC dell'infrastruttura condivisa, quindi le ACL non possono fornire l'isolamento richiesto.]
- correct: B
- learning.reason: Ciò consente di controllare l'ambito raggiungibile da ciascun collegamento di origine.
- learning.concept: L'associazione determina la tabella utilizzata dal traffico in ingresso per la ricerca delle route, mentre la propagazione registra le route in una tabella.
### ko
- title: 세그먼트 격리
- prompt: 프로덕션, 개발 및 공유 인프라를 동일한 Transit Gateway로 연결한다. 프로덕션과 개발은 각각 공유 인프라로 돌아가는 경로를 확보해야 하지만 서로 간의 직접 경로는 없어야 한다. 각 연결에 적용되는 경로를 어떻게 분리해야 하는가?
- choices: A=모든 VPC를 프로덕션 VPC에 개별 피어링 [프로덕션으로의 직접 연결을 늘리며, 공유 서비스에 한정된 TGW 경로 제어를 사용하지 않는다.] / B=서로 다른 TGW 라우팅 테이블을 연결하고 필요한 경로만 전파하거나 등록 [각 소스 연결에서 도달할 수 있는 범위를 제어할 수 있다.] / C=모든 연결을 같은 테이블에 연결하고 모든 경로 전파 [개발과 프로덕션 사이에도 경로가 만들어진다.] / D=모든 경로를 하나의 라우팅 테이블에 전파하고 공유 인프라 VPC의 ACL만으로 제어 [스포크 간 트래픽은 공유 인프라 VPC를 통과하지 않으므로 ACL로 격리할 수 없다.]
- correct: B
- learning.reason: 각 소스 연결에서 도달할 수 있는 범위를 제어할 수 있다.
- learning.concept: 연결은 들어오는 트래픽이 경로 조회에 사용할 테이블을 결정하고, 전파는 테이블에 경로를 등록한다.
### pt
- title: Isolamento de segmentos
- prompt: A produção, o desenvolvimento e a infraestrutura compartilhada estão conectados pelo mesmo Transit Gateway. A produção e o desenvolvimento devem ter um caminho de retorno para a infraestrutura compartilhada, mas não podem ter caminhos diretos entre si. Como isolar as rotas aplicadas a cada anexo?
- choices: A=Fazer peering individual de todas as VPCs com a VPC de produção [Isso aumenta as conexões diretas com a produção e não usa o controle de rotas do TGW limitado aos serviços compartilhados.] / B=Associar tabelas de rotas TGW diferentes e propagar ou registrar somente as rotas necessárias [Isso permite controlar o alcance de cada anexo de origem.] / C=Associar todos os anexos à mesma tabela e propagar todas as rotas [Essa configuração também criaria rotas entre desenvolvimento e produção.] / D=Propagar todas as rotas para uma tabela de rotas e controlar tudo apenas com as ACLs da VPC de infraestrutura compartilhada [O tráfego entre spokes não passa pela VPC de infraestrutura compartilhada, portanto as ACLs não conseguem fornecer o isolamento necessário.]
- correct: B
- learning.reason: Isso permite controlar o alcance de cada anexo de origem.
- learning.concept: A associação determina a tabela consultada pelo tráfego de entrada, enquanto a propagação registra as rotas na tabela.
### zh-CN
- title: 网段隔离
- prompt: 生产环境、开发环境和共享基础设施通过同一个 Transit Gateway 连接。生产环境和开发环境都必须保留返回共享基础设施的路径，但不能彼此拥有直接路径。如何隔离应用于各个连接的路由？
- choices: A=将所有 VPC 分别与生产 VPC 建立对等连接 [这会增加到生产环境的直接连接，并且不会使用仅限于共享服务的 TGW 路由控制。] / B=关联不同的 TGW 路由表，并仅传播或注册所需的路由 [这样可以控制每个源连接可到达的目标范围。] / C=将所有连接关联到同一个路由表，并传播所有路由 [这样也会在开发环境和生产环境之间创建路由。] / D=将所有路由传播到一个路由表，只通过共享基础设施 VPC 的 ACL 进行控制 [分支 VPC 之间的流量不会经过共享基础设施 VPC，因此 ACL 无法提供所需的隔离。]
- correct: B
- learning.reason: 这样可以控制每个源连接可到达的目标范围。
- learning.concept: 关联决定传入流量查找路由时使用的表，而传播会将路由注册到路由表中。
### zh-TW
- title: 區段隔離
- prompt: 生產環境、開發環境和共用基礎設施透過同一個 Transit Gateway 連接。生產環境和開發環境都必須保留通往共用基礎設施的回程路徑，但彼此不得擁有直接路徑。如何隔離套用到各個連接的路由？
- choices: A=將所有 VPC 分別與生產 VPC 建立對等連線 [這會增加通往生產環境的直接連線，且不會使用僅限於共用服務的 TGW 路由控制。] / B=關聯不同的 TGW 路由表，並僅傳播或註冊必要的路由 [這可以控制每個來源連接可到達的目的地範圍。] / C=將所有連接關聯至同一個路由表，並傳播所有路由 [這也會在開發環境與生產環境之間建立路由。] / D=將所有路由傳播到一個路由表，只透過共用基礎設施 VPC 的 ACL 控制 [分支 VPC 之間的流量不會經過共用基礎設施 VPC，因此 ACL 無法提供所需的隔離。]
- correct: B
- learning.reason: 這可以控制每個來源連接可到達的目的地範圍。
- learning.concept: 關聯決定傳入流量查找路由時使用的表，而傳播會將路由註冊到路由表中。

## ans-c01-practice-03@2 (correct A)

### ja
- title: 冗長VPNの切替
- prompt: 二つの独立したVPN接続で同一のオンプレミスプレフィックスを広告できる。片方が停止した際、アプリ側の名前解決を変更せずネットワークで経路を切り替える。
- choices: A=BGPを使用し、複数トンネルの経路広告と障害時の経路撤回を確認する [トンネル状態に応じて動的経路を再計算できる。] / B=DNSのTTLを短くする [IP経路の選択はDNSの応答キャッシュとは別である。] / C=同一トンネルの静的経路だけを維持する [経路が利用できなくなったとき別のトンネルを使える構成にならない。] / D=主系VPNへのより具体的な静的ルートを残す [経路が残ると動的な代替経路より最長一致で優先され続け得る。]
- correct: A
- learning.reason: トンネル状態に応じて動的経路を再計算できる。
- learning.concept: 経路が切り替わることに加え、戻り経路や運用上許容する収束時間を試験する。
### en
- title: Failover for Redundant VPN Connections
- prompt: Two independent VPN connections can advertise the same on-premises prefix. When one connection stops, the network must switch routes without changing name resolution on the application side. What should be used?
- choices: A=Use BGP and verify route advertisements over multiple tunnels and route withdrawal when a failure occurs [Dynamic routes can be recalculated according to tunnel status.] / B=Shorten the DNS TTL [IP route selection is separate from DNS response caching.] / C=Maintain only static routes for the same tunnel [This does not create a configuration that can use another tunnel when the route becomes unavailable.] / D=Keep a more specific static route to the primary VPN [If the route remains, longest-prefix matching may continue to prefer it over a dynamic alternative route.]
- correct: A
- learning.reason: Dynamic routes can be recalculated according to tunnel status.
- learning.concept: In addition to verifying route switching, test the return path and the convergence time allowed operationally.
### de
- title: Umschaltung bei redundanten VPNs
- prompt: Zwei unabhängige VPN-Verbindungen können dasselbe Präfix der lokalen Umgebung bekannt geben. Wenn eine Verbindung ausfällt, muss das Netzwerk die Routen umschalten, ohne die Namensauflösung auf der Anwendungsseite zu ändern. Was sollte verwendet werden?
- choices: A=BGP verwenden und Routenankündigungen über mehrere Tunnel sowie den Rückzug von Routen bei einem Ausfall überprüfen [Dynamische Routen können abhängig vom Tunnelstatus neu berechnet werden.] / B=Die DNS-TTL verkürzen [Die Auswahl von IP-Routen ist von der Zwischenspeicherung von DNS-Antworten getrennt.] / C=Nur statische Routen für denselben Tunnel beibehalten [Dadurch entsteht keine Konfiguration, die bei Nichtverfügbarkeit der Route einen anderen Tunnel verwenden kann.] / D=Eine spezifischere statische Route zum primären VPN beibehalten [Wenn die Route bestehen bleibt, kann sie aufgrund der Längsten-Präfix-Übereinstimmung weiterhin gegenüber einer dynamischen Ersatzroute bevorzugt werden.]
- correct: A
- learning.reason: Dynamische Routen können abhängig vom Tunnelstatus neu berechnet werden.
- learning.concept: Prüfen Sie neben der Routenumschaltung auch den Rückweg und die betrieblich zulässige Konvergenzzeit.
### es
- title: Conmutación por error de VPN redundantes
- prompt: Dos conexiones VPN independientes pueden anunciar el mismo prefijo del entorno local. Cuando una conexión se detiene, la red debe cambiar de ruta sin modificar la resolución de nombres en el lado de la aplicación. ¿Qué se debe usar?
- choices: A=Usar BGP y comprobar los anuncios de rutas en varios túneles y la retirada de rutas cuando se produce un fallo [Las rutas dinámicas se pueden recalcular según el estado del túnel.] / B=Reducir el TTL de DNS [La selección de rutas IP es independiente de la caché de respuestas DNS.] / C=Mantener únicamente rutas estáticas para el mismo túnel [Esto no crea una configuración que pueda utilizar otro túnel cuando la ruta deje de estar disponible.] / D=Mantener una ruta estática más específica hacia la VPN principal [Si la ruta permanece, la coincidencia de prefijo más largo puede seguir priorizándola frente a una ruta alternativa dinámica.]
- correct: A
- learning.reason: Las rutas dinámicas se pueden recalcular según el estado del túnel.
- learning.concept: Además de comprobar el cambio de ruta, pruebe la ruta de retorno y el tiempo de convergencia aceptable desde el punto de vista operativo.
### fr
- title: Basculement d’un VPN redondant
- prompt: Deux connexions VPN indépendantes peuvent annoncer le même préfixe sur site. Lorsqu’une connexion s’arrête, le réseau doit basculer entre les routes sans modifier la résolution de noms côté application. Que faut-il utiliser ?
- choices: A=Utiliser BGP et vérifier les annonces de routes sur plusieurs tunnels ainsi que le retrait des routes en cas de panne [Les routes dynamiques peuvent être recalculées selon l’état du tunnel.] / B=Réduire la durée de vie DNS (TTL) [La sélection des routes IP est indépendante de la mise en cache des réponses DNS.] / C=Conserver uniquement des routes statiques pour le même tunnel [Cela ne permet pas d’utiliser un autre tunnel lorsque la route devient indisponible.] / D=Conserver une route statique plus spécifique vers le VPN principal [Si la route reste présente, la correspondance de préfixe la plus longue peut continuer à la privilégier par rapport à une route de remplacement dynamique.]
- correct: A
- learning.reason: Les routes dynamiques peuvent être recalculées selon l’état du tunnel.
- learning.concept: Outre le basculement des routes, testez le chemin retour et le délai de convergence acceptable pour l’exploitation.
### it
- title: Failover di VPN ridondanti
- prompt: Due connessioni VPN indipendenti possono annunciare lo stesso prefisso on-premises. Quando una connessione si interrompe, la rete deve cambiare route senza modificare la risoluzione dei nomi sul lato dell'applicazione. Che cosa è necessario utilizzare?
- choices: A=Usare BGP e verificare gli annunci delle route su più tunnel e il ritiro delle route in caso di guasto [Le route dinamiche possono essere ricalcolate in base allo stato del tunnel.] / B=Ridurre il TTL del DNS [La selezione delle route IP è separata dalla memorizzazione nella cache delle risposte DNS.] / C=Mantenere solo route statiche per lo stesso tunnel [Ciò non crea una configurazione in grado di usare un altro tunnel quando la route non è disponibile.] / D=Mantenere una route statica più specifica verso la VPN primaria [Se la route rimane presente, la corrispondenza con il prefisso più lungo potrebbe continuare a preferirla rispetto a una route alternativa dinamica.]
- correct: A
- learning.reason: Le route dinamiche possono essere ricalcolate in base allo stato del tunnel.
- learning.concept: Oltre a verificare il cambio di route, testare il percorso di ritorno e il tempo di convergenza accettabile dal punto di vista operativo.
### ko
- title: 중복 VPN 전환
- prompt: 두 개의 독립적인 VPN 연결이 동일한 온프레미스 접두사를 광고할 수 있다. 한 연결이 중단되면 애플리케이션 측의 이름 확인을 변경하지 않고 네트워크에서 경로를 전환해야 한다. 무엇을 사용해야 하는가?
- choices: A=BGP를 사용하고 여러 터널의 경로 광고와 장애 발생 시 경로 철회를 확인 [터널 상태에 따라 동적 경로를 다시 계산할 수 있다.] / B=DNS TTL 단축 [IP 경로 선택은 DNS 응답 캐싱과 별개다.] / C=동일한 터널의 정적 경로만 유지 [경로를 사용할 수 없게 되었을 때 다른 터널을 사용할 수 있는 구성이 되지 않는다.] / D=주 VPN으로 향하는 더 구체적인 정적 경로 유지 [경로가 남아 있으면 최장 접두사 일치로 인해 동적 대체 경로보다 계속 우선될 수 있다.]
- correct: A
- learning.reason: 터널 상태에 따라 동적 경로를 다시 계산할 수 있다.
- learning.concept: 경로 전환뿐 아니라 반환 경로와 운영상 허용되는 수렴 시간도 테스트한다.
### pt
- title: Comutação de VPN redundante
- prompt: Duas conexões VPN independentes podem anunciar o mesmo prefixo do ambiente local. Quando uma conexão parar, a rede deverá alternar as rotas sem alterar a resolução de nomes no lado da aplicação. O que deve ser usado?
- choices: A=Usar BGP e verificar os anúncios de rotas em vários túneis e a retirada de rotas em caso de falha [As rotas dinâmicas podem ser recalculadas de acordo com o estado do túnel.] / B=Reduzir o TTL do DNS [A seleção de rotas IP é separada do armazenamento em cache das respostas DNS.] / C=Manter somente rotas estáticas para o mesmo túnel [Isso não cria uma configuração que possa usar outro túnel quando a rota ficar indisponível.] / D=Manter uma rota estática mais específica para a VPN principal [Se a rota permanecer, a correspondência de prefixo mais longo poderá continuar priorizando-a em relação a uma rota alternativa dinâmica.]
- correct: A
- learning.reason: As rotas dinâmicas podem ser recalculadas de acordo com o estado do túnel.
- learning.concept: Além de verificar a comutação de rotas, teste o caminho de retorno e o tempo de convergência operacionalmente aceitável.
### zh-CN
- title: 冗余 VPN 的故障切换
- prompt: 两个独立的 VPN 连接可以通告相同的本地网络前缀。当其中一个连接停止时，网络必须在不更改应用侧名称解析的情况下切换路由。应使用什么？
- choices: A=使用 BGP，并验证多个隧道上的路由通告以及发生故障时的路由撤回 [可以根据隧道状态重新计算动态路由。] / B=缩短 DNS TTL [IP 路由选择与 DNS 响应缓存无关。] / C=仅维护同一隧道的静态路由 [这不会形成在路由不可用时使用另一个隧道的配置。] / D=保留指向主 VPN 的更具体静态路由 [如果该路由仍然存在，最长前缀匹配可能会继续优先选择它，而不是动态备用路由。]
- correct: A
- learning.reason: 可以根据隧道状态重新计算动态路由。
- learning.concept: 除了验证路由切换，还要测试返回路径以及运维上允许的收敛时间。
### zh-TW
- title: 備援 VPN 的切換
- prompt: 兩個獨立的 VPN 連線可以廣告相同的內部部署字首。當其中一個連線停止時，網路必須在不變更應用程式端名稱解析的情況下切換路由。應使用什麼？
- choices: A=使用 BGP，並確認多個通道上的路由廣告以及故障時的路由撤回 [可以根據通道狀態重新計算動態路由。] / B=縮短 DNS TTL [IP 路由選擇與 DNS 回應快取無關。] / C=只維持相同通道的靜態路由 [這不會形成路由無法使用時改用另一個通道的設定。] / D=保留通往主要 VPN 的更具體靜態路由 [如果該路由仍然存在，最長前綴比對可能會繼續優先選擇它，而非動態替代路由。]
- correct: A
- learning.reason: 可以根據通道狀態重新計算動態路由。
- learning.concept: 除了確認路由切換，也要測試回程路徑以及營運上可接受的收斂時間。

## ans-c01-practice-04@2 (correct D)

### ja
- title: 非対称ルーティング対策
- prompt: 単一のTransit Gatewayに複数AZの検査VPCを接続し、ステートフルな検査装置への経路を設計した。選択された検査VPCアタッチメントのAZがフローの往路と復路で変わらないようにする設定はどれか。
- choices: A=検査対象となる送信元VPCの各アタッチメントだけでアプライアンスモードを有効にする [必要なのは検査VPC側でのフローのAZ選択の維持である。] / B=検査VPCのCIDRを拡大する [アドレス範囲を増やしても同一フローのAZ選択を維持しない。] / C=VPC Flow Logsの保管期間を延ばす [通信を記録する機能で、往復経路の対称性は制御しない。] / D=検査VPCのアタッチメントでアプライアンスモードを有効にする [フローの期間中、検査VPCアタッチメントで選んだAZを維持する設計ができる。]
- correct: D
- learning.reason: フローの期間中、検査VPCアタッチメントで選んだAZを維持する設計ができる。
- learning.concept: アプライアンスモードに加えて、検査装置へのルーティングを往復ともに確認する。
### en
- title: Preventing Asymmetric Routing
- prompt: A single Transit Gateway connects inspection VPCs in multiple AZs, and routes to stateful inspection appliances have been designed. Which setting keeps the selected inspection VPC attachment AZ the same for the forward and return paths of a flow?
- choices: A=Enable appliance mode only on the attachments of the source VPCs being inspected [The required setting is to preserve the flow's AZ selection on the inspection VPC side.] / B=Expand the inspection VPC's CIDR [Increasing the address range does not preserve the AZ selection for the same flow.] / C=Extend the retention period for VPC Flow Logs [This records traffic but does not control path symmetry.] / D=Enable appliance mode on the inspection VPC's attachment [This design can preserve the AZ selected on the inspection VPC attachment for the duration of the flow.]
- correct: D
- learning.reason: This design can preserve the AZ selected on the inspection VPC attachment for the duration of the flow.
- learning.concept: In addition to appliance mode, verify routing to the inspection appliance in both directions.
### de
- title: Verhindern von asymmetrischem Routing
- prompt: Ein einzelnes Transit Gateway verbindet Inspektions-VPCs in mehreren AZs, und das Routing zu zustandsbehafteten Inspektions-Appliances wurde entworfen. Welche Einstellung sorgt dafür, dass die AZ des ausgewählten Inspektions-VPC-Attachments auf dem Hin- und Rückweg eines Flows gleich bleibt?
- choices: A=Den Appliance-Modus nur auf den Attachments der zu prüfenden Quell-VPCs aktivieren [Erforderlich ist die Beibehaltung der AZ-Auswahl des Flows auf der Seite der Inspektions-VPC.] / B=Den CIDR-Bereich der Inspektions-VPC erweitern [Eine Vergrößerung des Adressbereichs hält die AZ-Auswahl für denselben Flow nicht bei.] / C=Die Aufbewahrungsdauer von VPC Flow Logs verlängern [Damit wird Datenverkehr aufgezeichnet, aber die Symmetrie des Hin- und Rückwegs nicht gesteuert.] / D=Den Appliance-Modus auf dem Attachment der Inspektions-VPC aktivieren [So kann die auf dem Inspektions-VPC-Attachment ausgewählte AZ für die Dauer des Flows beibehalten werden.]
- correct: D
- learning.reason: So kann die auf dem Inspektions-VPC-Attachment ausgewählte AZ für die Dauer des Flows beibehalten werden.
- learning.concept: Prüfen Sie zusätzlich zum Appliance-Modus das Routing zur Inspektions-Appliance in beide Richtungen.
### es
- title: Prevención del enrutamiento asimétrico
- prompt: Un único Transit Gateway conecta VPC de inspección en varias AZ y se han diseñado las rutas hacia dispositivos de inspección con estado. ¿Qué configuración mantiene la misma AZ de la conexión de la VPC de inspección seleccionada en las rutas de ida y de retorno de un flujo?
- choices: A=Activar el modo appliance solo en las conexiones de las VPC de origen que se inspeccionan [Lo necesario es conservar la selección de AZ del flujo en el lado de la VPC de inspección.] / B=Ampliar el CIDR de la VPC de inspección [Aumentar el intervalo de direcciones no conserva la selección de AZ del mismo flujo.] / C=Ampliar el periodo de retención de VPC Flow Logs [Esto registra el tráfico, pero no controla la simetría de las rutas de ida y retorno.] / D=Activar el modo appliance en la conexión de la VPC de inspección [Este diseño puede conservar durante todo el flujo la AZ seleccionada en la conexión de la VPC de inspección.]
- correct: D
- learning.reason: Este diseño puede conservar durante todo el flujo la AZ seleccionada en la conexión de la VPC de inspección.
- learning.concept: Además del modo appliance, compruebe el enrutamiento hacia el dispositivo de inspección en ambas direcciones.
### fr
- title: Prévention du routage asymétrique
- prompt: Un seul Transit Gateway connecte des VPC d’inspection situés dans plusieurs AZ, et le routage vers des appliances d’inspection avec état a été conçu. Quel paramètre permet de conserver la même AZ pour l’attachement du VPC d’inspection sélectionné sur les chemins aller et retour d’un flux ?
- choices: A=Activer le mode appliance uniquement sur les attachements des VPC sources inspectés [Le besoin est de conserver la sélection d’AZ du flux du côté du VPC d’inspection.] / B=Étendre le CIDR du VPC d’inspection [L’augmentation de la plage d’adresses ne conserve pas la sélection d’AZ pour un même flux.] / C=Prolonger la période de conservation de VPC Flow Logs [Cela enregistre le trafic, mais ne contrôle pas la symétrie des chemins aller et retour.] / D=Activer le mode appliance sur l’attachement du VPC d’inspection [Cette conception peut conserver l’AZ sélectionnée sur l’attachement du VPC d’inspection pendant toute la durée du flux.]
- correct: D
- learning.reason: Cette conception peut conserver l’AZ sélectionnée sur l’attachement du VPC d’inspection pendant toute la durée du flux.
- learning.concept: En plus du mode appliance, vérifiez le routage vers l’appliance d’inspection dans les deux directions.
### it
- title: Prevenzione del routing asimmetrico
- prompt: Un singolo Transit Gateway connette VPC di ispezione in più AZ e sono state progettate le route verso dispositivi di ispezione stateful. Quale impostazione mantiene la stessa AZ del collegamento della VPC di ispezione selezionata nei percorsi di andata e ritorno di un flusso?
- choices: A=Abilitare la modalità appliance solo sui collegamenti delle VPC di origine sottoposte a ispezione [È necessario mantenere la selezione dell'AZ del flusso sul lato della VPC di ispezione.] / B=Ampliare il CIDR della VPC di ispezione [Aumentare l'intervallo di indirizzi non mantiene la selezione dell'AZ per lo stesso flusso.] / C=Prolungare il periodo di conservazione di VPC Flow Logs [Questa funzione registra il traffico, ma non controlla la simmetria dei percorsi di andata e ritorno.] / D=Abilitare la modalità appliance sul collegamento della VPC di ispezione [Questa progettazione può mantenere l'AZ selezionata sul collegamento della VPC di ispezione per la durata del flusso.]
- correct: D
- learning.reason: Questa progettazione può mantenere l'AZ selezionata sul collegamento della VPC di ispezione per la durata del flusso.
- learning.concept: Oltre alla modalità appliance, verificare il routing verso il dispositivo di ispezione in entrambe le direzioni.
### ko
- title: 비대칭 라우팅 방지
- prompt: 단일 Transit Gateway에 여러 AZ의 검사 VPC를 연결하고 상태 저장 검사 장치로 가는 경로를 설계했다. 선택된 검사 VPC 연결의 AZ가 흐름의 정방향과 반환 경로에서 동일하게 유지되도록 하려면 어떤 설정을 사용해야 하는가?
- choices: A=검사 대상 소스 VPC의 각 연결에서만 어플라이언스 모드 활성화 [필요한 것은 검사 VPC 측에서 흐름의 AZ 선택을 유지하는 것이다.] / B=검사 VPC의 CIDR 확장 [주소 범위를 늘려도 동일한 흐름의 AZ 선택은 유지되지 않는다.] / C=VPC Flow Logs 보존 기간 연장 [트래픽을 기록하지만 왕복 경로의 대칭성을 제어하지는 않는다.] / D=검사 VPC의 연결에서 어플라이언스 모드 활성화 [흐름이 지속되는 동안 검사 VPC 연결에서 선택한 AZ를 유지하는 설계가 가능하다.]
- correct: D
- learning.reason: 흐름이 지속되는 동안 검사 VPC 연결에서 선택한 AZ를 유지하는 설계가 가능하다.
- learning.concept: 어플라이언스 모드와 함께 검사 장치로 향하는 양방향 라우팅을 확인한다.
### pt
- title: Prevenção de roteamento assimétrico
- prompt: Um único Transit Gateway conecta VPCs de inspeção em várias AZs, e as rotas para dispositivos de inspeção com estado já foram projetadas. Qual configuração mantém a AZ da conexão da VPC de inspeção selecionada igual nos caminhos de ida e de retorno de um fluxo?
- choices: A=Ativar o modo de appliance somente nas conexões das VPCs de origem que estão sendo inspecionadas [O necessário é manter a seleção de AZ do fluxo no lado da VPC de inspeção.] / B=Expandir o CIDR da VPC de inspeção [Aumentar o intervalo de endereços não mantém a seleção de AZ do mesmo fluxo.] / C=Aumentar o período de retenção do VPC Flow Logs [Isso registra o tráfego, mas não controla a simetria do caminho de ida e volta.] / D=Ativar o modo de appliance na conexão da VPC de inspeção [Esse projeto pode manter a AZ selecionada na conexão da VPC de inspeção durante o fluxo.]
- correct: D
- learning.reason: Esse projeto pode manter a AZ selecionada na conexão da VPC de inspeção durante o fluxo.
- learning.concept: Além do modo de appliance, verifique o roteamento até o dispositivo de inspeção nas duas direções.
### zh-CN
- title: 防止非对称路由
- prompt: 单个 Transit Gateway 连接多个可用区中的检查 VPC，并且已经设计了通往有状态检查设备的路由。应使用哪项设置，才能使所选检查 VPC 连接的可用区在流量的正向路径和返回路径中保持不变？
- choices: A=仅在被检查的源 VPC 的各个连接上启用设备模式 [所需的是在检查 VPC 侧保持流量的可用区选择。] / B=扩大检查 VPC 的 CIDR [增加地址范围不会保持同一流量的可用区选择。] / C=延长 VPC Flow Logs 的保留期 [这项功能用于记录通信，但不会控制往返路径的对称性。] / D=在检查 VPC 的连接上启用设备模式 [这种设计可以在流量持续期间保持检查 VPC 连接所选择的可用区。]
- correct: D
- learning.reason: 这种设计可以在流量持续期间保持检查 VPC 连接所选择的可用区。
- learning.concept: 除设备模式外，还要验证去往检查设备的双向路由。
### zh-TW
- title: 防止非對稱路由
- prompt: 單一 Transit Gateway 連接多個可用區中的檢查 VPC，並且已設計通往具狀態檢查設備的路由。要讓所選檢查 VPC 連接的可用區在流量的正向與回程路徑中保持不變，應使用哪項設定？
- choices: A=只在受檢查來源 VPC 的各個連接上啟用設備模式 [必要的是在檢查 VPC 端維持流量的可用區選擇。] / B=擴大檢查 VPC 的 CIDR [增加位址範圍不會維持同一流量的可用區選擇。] / C=延長 VPC Flow Logs 的保留期間 [這是記錄流量的功能，不會控制往返路徑的對稱性。] / D=在檢查 VPC 的連接上啟用設備模式 [這種設計可以在流量持續期間維持檢查 VPC 連接所選擇的可用區。]
- correct: D
- learning.reason: 這種設計可以在流量持續期間維持檢查 VPC 連接所選擇的可用區。
- learning.concept: 除了設備模式，也要確認往返方向通往檢查設備的路由。

## ans-c01-practice-05@2 (correct B)

### ja
- title: 重複CIDRの接続
- prompt: 重複CIDRの複数VPCから、提供側VPCのNLBが公開する一つのTCPサービスを使う。既存のIPを変更せず、利用者から提供VPC全体への経路を公開しない。
- choices: A=VPCピアリングで重複CIDRを両側に登録する [重複するVPCへのピアリングは作成できない。] / B=PrivateLinkのエンドポイントサービスを提供する [利用側のエンドポイントを経由し、VPC全体を相互ルーティングしない。] / C=Direct Connectだけを追加する [VPC間の重複CIDRとサービス単位の公開を解決しない。] / D=Transit Gatewayで双方の重複経路を相互伝播する [宛先を一意に識別できず、サービス単位の分離にもならない。]
- correct: B
- learning.reason: 利用側のエンドポイントを経由し、VPC全体を相互ルーティングしない。
- learning.concept: 接続先をサービス単位で限定できる場合、ネットワーク全体を相互接続する必要はない。
### en
- title: Connecting VPCs with overlapping CIDR ranges
- prompt: Multiple VPCs with overlapping CIDR ranges need to use a single TCP service exposed by an NLB in a provider VPC. Existing IP addresses must not change, and routes to the provider VPC as a whole must not be exposed to consumers.
- choices: A=Register the overlapping CIDR ranges on both sides of a VPC peering connection [A peering connection cannot be created for VPCs with overlapping CIDR ranges.] / B=Provide a PrivateLink endpoint service [Consumers connect through their endpoints without routing the VPCs to each other as a whole.] / C=Add only Direct Connect [This does not resolve overlapping CIDR ranges between the VPCs or expose the service at the service level.] / D=Propagate both overlapping routes through a Transit Gateway [The destinations cannot be identified uniquely, and this does not provide service-level isolation.]
- correct: B
- learning.reason: Consumers connect to the provider through endpoints without routing the VPCs to each other as a whole.
- learning.concept: When access can be limited to a specific service, the entire networks do not need to be interconnected.
### de
- title: VPCs mit sich überschneidenden CIDR-Bereichen verbinden
- prompt: Mehrere VPCs mit sich überschneidenden CIDR-Bereichen müssen einen einzelnen TCP-Service verwenden, den ein NLB in einer Provider-VPC veröffentlicht. Bestehende IP-Adressen dürfen nicht geändert werden, und Routen zur gesamten Provider-VPC dürfen für die Nutzer nicht veröffentlicht werden.
- choices: A=Die sich überschneidenden CIDR-Bereiche auf beiden Seiten eines VPC-Peering registrieren [Für VPCs mit sich überschneidenden CIDR-Bereichen kann keine Peering-Verbindung erstellt werden.] / B=Einen PrivateLink-Endpoint-Service bereitstellen [Die Nutzer verbinden sich über ihre Endpoints, ohne die VPCs insgesamt miteinander zu routen.] / C=Nur Direct Connect hinzufügen [Damit werden weder die sich überschneidenden CIDR-Bereiche zwischen den VPCs noch die Veröffentlichung auf Serviceebene gelöst.] / D=Beide sich überschneidenden Routen über Transit Gateway gegenseitig propagieren [Die Ziele können nicht eindeutig bestimmt werden, und eine Isolation auf Serviceebene wird dadurch ebenfalls nicht erreicht.]
- correct: B
- learning.reason: Die Nutzer verbinden sich über Endpoints mit dem Provider, ohne die VPCs insgesamt miteinander zu routen.
- learning.concept: Wenn der Zugriff auf einen bestimmten Service beschränkt werden kann, müssen die gesamten Netzwerke nicht miteinander verbunden werden.
### es
- title: Conexión de VPC con rangos CIDR superpuestos
- prompt: Varias VPC con rangos CIDR superpuestos deben utilizar un único servicio TCP expuesto por un NLB en una VPC proveedora. No se deben cambiar las direcciones IP existentes ni exponer a los consumidores las rutas hacia toda la VPC proveedora.
- choices: A=Registrar los rangos CIDR superpuestos en ambos lados de un emparejamiento de VPC [No se puede crear un emparejamiento entre VPC con rangos CIDR superpuestos.] / B=Proporcionar un servicio de endpoint de PrivateLink [Los consumidores se conectan mediante sus endpoints sin enrutar las VPC entre sí como un todo.] / C=Añadir únicamente Direct Connect [Esto no resuelve los CIDR superpuestos entre las VPC ni expone el servicio a nivel de servicio.] / D=Propagar mutuamente las rutas superpuestas mediante Transit Gateway [Los destinos no se pueden identificar de forma exclusiva y tampoco se obtiene aislamiento a nivel de servicio.]
- correct: B
- learning.reason: Los consumidores se conectan al proveedor mediante endpoints sin enrutar las VPC entre sí como un todo.
- learning.concept: Cuando el acceso puede limitarse a un servicio específico, no es necesario interconectar las redes completas.
### fr
- title: Connecter des VPC avec des plages CIDR qui se chevauchent
- prompt: Plusieurs VPC dont les plages CIDR se chevauchent doivent utiliser un même service TCP exposé par un NLB dans un VPC fournisseur. Les adresses IP existantes ne doivent pas être modifiées et les routes vers l’ensemble du VPC fournisseur ne doivent pas être exposées aux consommateurs.
- choices: A=Enregistrer les plages CIDR qui se chevauchent des deux côtés d’un peering de VPC [Il n’est pas possible de créer un peering entre des VPC dont les plages CIDR se chevauchent.] / B=Fournir un service d’endpoint PrivateLink [Les consommateurs se connectent via leurs endpoints sans effectuer le routage global des VPC entre eux.] / C=Ajouter uniquement Direct Connect [Cela ne résout ni le chevauchement des CIDR entre les VPC ni l’exposition du service au niveau du service.] / D=Propager les deux routes qui se chevauchent via Transit Gateway [Les destinations ne peuvent pas être identifiées de manière unique et cette solution n’assure pas non plus une isolation au niveau du service.]
- correct: B
- learning.reason: Les consommateurs se connectent au fournisseur via des endpoints sans effectuer le routage global des VPC entre eux.
- learning.concept: Lorsque l’accès peut être limité à un service donné, il n’est pas nécessaire d’interconnecter l’ensemble des réseaux.
### it
- title: Connessione di VPC con intervalli CIDR sovrapposti
- prompt: Più VPC con intervalli CIDR sovrapposti devono utilizzare un singolo servizio TCP esposto da un NLB in una VPC del provider. Gli indirizzi IP esistenti non devono essere modificati e ai consumer non devono essere esposte le route verso l’intera VPC del provider.
- choices: A=Registrare gli intervalli CIDR sovrapposti su entrambi i lati di un peering VPC [Non è possibile creare un peering tra VPC con intervalli CIDR sovrapposti.] / B=Fornire un servizio endpoint PrivateLink [I consumer si connettono tramite i propri endpoint senza instradare le VPC reciprocamente nel loro insieme.] / C=Aggiungere solo Direct Connect [Questa soluzione non risolve i CIDR sovrapposti tra le VPC e non espone il servizio a livello di servizio.] / D=Propagare reciprocamente le route sovrapposte tramite Transit Gateway [Le destinazioni non possono essere identificate in modo univoco e non si ottiene neppure l’isolamento a livello di servizio.]
- correct: B
- learning.reason: I consumer si connettono al provider tramite endpoint senza instradare le VPC reciprocamente nel loro insieme.
- learning.concept: Quando l’accesso può essere limitato a un servizio specifico, non è necessario interconnettere intere reti.
### ko
- title: CIDR이 중복되는 VPC 연결
- prompt: CIDR이 중복되는 여러 VPC에서 제공자 VPC의 NLB가 공개하는 하나의 TCP 서비스를 사용해야 한다. 기존 IP는 변경하지 않고, 사용자가 제공자 VPC 전체로 라우팅할 수 있는 경로는 공개하지 않아야 한다.
- choices: A=VPC 피어링의 양쪽에 중복 CIDR을 등록한다 [CIDR이 중복되는 VPC 간에는 피어링 연결을 생성할 수 없다.] / B=PrivateLink 엔드포인트 서비스를 제공한다 [사용자는 엔드포인트를 통해 연결하며 VPC 전체를 서로 라우팅하지 않는다.] / C=Direct Connect만 추가한다 [VPC 간 중복 CIDR과 서비스 단위 공개 문제를 해결하지 못한다.] / D=Transit Gateway를 통해 양쪽의 중복 경로를 서로 전파한다 [대상을 고유하게 식별할 수 없고 서비스 단위 격리도 제공하지 못한다.]
- correct: B
- learning.reason: 사용자는 엔드포인트를 통해 제공자에 연결하며 VPC 전체를 서로 라우팅하지 않는다.
- learning.concept: 특정 서비스 단위로 액세스를 제한할 수 있다면 전체 네트워크를 상호 연결할 필요가 없다.
### pt
- title: Conexão de VPCs com CIDRs sobrepostos
- prompt: Várias VPCs com CIDRs sobrepostos precisam usar um único serviço TCP exposto por um NLB em uma VPC provedora. Os IPs existentes não podem ser alterados, e as rotas para a VPC provedora como um todo não podem ser expostas aos consumidores.
- choices: A=Registrar os CIDRs sobrepostos nos dois lados de um emparelhamento de VPCs [Não é possível criar um emparelhamento entre VPCs com CIDRs sobrepostos.] / B=Fornecer um serviço de endpoint do PrivateLink [Os consumidores se conectam por meio de seus endpoints sem fazer o roteamento das VPCs como um todo.] / C=Adicionar somente o Direct Connect [Isso não resolve os CIDRs sobrepostos entre as VPCs nem publica o serviço no nível do serviço.] / D=Propagar mutuamente as rotas sobrepostas pelo Transit Gateway [Não é possível identificar os destinos de forma exclusiva, e isso também não fornece isolamento no nível do serviço.]
- correct: B
- learning.reason: Os consumidores se conectam ao provedor por meio de endpoints sem fazer o roteamento das VPCs como um todo.
- learning.concept: Quando o acesso pode ser limitado a um serviço específico, não é necessário interconectar as redes inteiras.
### zh-CN
- title: 连接 CIDR 重叠的 VPC
- prompt: 多个 CIDR 重叠的 VPC 需要使用提供方 VPC 中的 NLB 所公开的一个 TCP 服务。不得更改现有 IP，也不得向使用者公开通往整个提供方 VPC 的路由。
- choices: A=在 VPC 对等连接两端注册重叠的 CIDR [CIDR 重叠的 VPC 无法创建对等连接。] / B=提供 PrivateLink 端点服务 [使用者通过自己的端点进行连接，而不会让两个 VPC 整体相互路由。] / C=仅添加 Direct Connect [这既不能解决 VPC 之间的 CIDR 重叠，也不能按服务粒度公开服务。] / D=通过 Transit Gateway 相互传播双方的重叠路由 [无法唯一识别目标，而且这也不能实现服务级隔离。]
- correct: B
- learning.reason: 使用者通过端点连接到提供方，而不会让两个 VPC 整体相互路由。
- learning.concept: 如果可以将访问范围限制为特定服务，就不必将整个网络互连。
### zh-TW
- title: 連線 CIDR 重疊的 VPC
- prompt: 多個 CIDR 重疊的 VPC 需要使用提供者 VPC 中 NLB 公開的一項 TCP 服務。不得變更現有 IP，且不得向使用者公開通往整個提供者 VPC 的路由。
- choices: A=在 VPC 對等連線兩端註冊重疊的 CIDR [CIDR 重疊的 VPC 無法建立對等連線。] / B=提供 PrivateLink 端點服務 [使用者透過自己的端點連線，而不會讓兩個 VPC 整體互相路由。] / C=只新增 Direct Connect [這無法解決 VPC 間的 CIDR 重疊，也無法以服務為單位公開服務。] / D=透過 Transit Gateway 互相傳播雙方的重疊路由 [無法唯一識別目的地，也無法實現服務層級的隔離。]
- correct: B
- learning.reason: 使用者透過端點連線至提供者，而不會讓兩個 VPC 整體互相路由。
- learning.concept: 如果能將存取限制在特定服務，就不需要互連整個網路。

## ans-c01-practice-06@2 (correct C)

### ja
- title: オンプレミスからS3へのプライベート接続
- prompt: オンプレミスのバックアップクライアントはVPNでVPCに到達する。S3のAPIをプライベートIP宛てに呼び、インターネット接続もS3の公開IP宛ての接続も禁止したい。
- choices: A=VPC内のS3ゲートウェイエンドポイントをVPN越しに直接使う [ゲートウェイエンドポイントはオンプレミスから推移的には利用できない。] / B=パブリックNAT経由でS3の公開エンドポイントに出る [通信先IPをプライベートにする要件を満たさない。] / C=S3インターフェイスエンドポイントのプライベートIPへ到達させる [VPNからVPC内のエンドポイントネットワークインターフェイスへ接続できる。] / D=S3のAccelerateエンドポイントを使う [公開サービスエンドポイントの利用で、プライベートIP経由にならない。]
- correct: C
- learning.reason: VPNからVPC内のエンドポイントネットワークインターフェイスへ接続できる。
- learning.concept: エンドポイントのDNS解決、443/TCPルール、VPNからの経路を合わせて確認する。
### en
- title: Private connectivity to S3 from on premises
- prompt: An on-premises backup client reaches a VPC over a VPN. It must call the S3 API using a private destination IP, with both Internet connectivity and connections to S3 public IP addresses prohibited.
- choices: A=Use the S3 gateway endpoint in the VPC directly over the VPN [Gateway endpoints cannot be used transitively from on-premises networks.] / B=Access the S3 public endpoint through a public NAT gateway [The destination IP would not be private, so this does not meet the requirement.] / C=Reach the private IP addresses of an S3 interface endpoint [The VPN can connect to the endpoint network interfaces inside the VPC.] / D=Use an S3 Accelerate endpoint [This uses a public service endpoint and does not provide access through private IP addresses.]
- correct: C
- learning.reason: The VPN can connect to the endpoint network interfaces inside the VPC.
- learning.concept: Check endpoint DNS resolution, the 443/TCP rules, and the route from the VPN together.
### de
- title: Private Verbindung von On-Premises zu S3
- prompt: Ein Backup-Client in einer On-Premises-Umgebung erreicht eine VPC über ein VPN. Er muss die S3-API über eine private Ziel-IP aufrufen, wobei sowohl die Internetverbindung als auch Verbindungen zu öffentlichen IPs von S3 verboten sind.
- choices: A=Den S3-Gateway-Endpoint in der VPC direkt über das VPN verwenden [Gateway-Endpoints können von On-Premises aus nicht transitiv verwendet werden.] / B=Über ein öffentliches NAT-Gateway den öffentlichen S3-Endpoint aufrufen [Die Ziel-IP wäre nicht privat, daher wird die Anforderung nicht erfüllt.] / C=Die privaten IP-Adressen eines S3-Interface-Endpoints erreichen [Das VPN kann eine Verbindung zu den Endpoint-Netzwerkschnittstellen innerhalb der VPC herstellen.] / D=Einen S3-Accelerate-Endpoint verwenden [Dabei wird ein öffentlicher Service-Endpoint verwendet; der Zugriff erfolgt nicht über private IPs.]
- correct: C
- learning.reason: Das VPN kann eine Verbindung zu den Endpoint-Netzwerkschnittstellen innerhalb der VPC herstellen.
- learning.concept: Prüfen Sie gemeinsam die DNS-Auflösung des Endpoints, die 443/TCP-Regeln und die Route vom VPN.
### es
- title: Conexión privada a S3 desde las instalaciones locales
- prompt: Un cliente de copias de seguridad local llega a una VPC mediante una VPN. Debe llamar a la API de S3 usando una IP privada de destino, y se deben prohibir tanto la conectividad a Internet como las conexiones a las IP públicas de S3.
- choices: A=Utilizar directamente el endpoint de gateway de S3 de la VPC a través de la VPN [Los endpoints de gateway no se pueden utilizar de forma transitiva desde las instalaciones locales.] / B=Acceder al endpoint público de S3 mediante una NAT pública [La IP de destino no sería privada, por lo que no se cumpliría el requisito.] / C=Llegar a las IP privadas de un endpoint de interfaz de S3 [La VPN puede conectarse a las interfaces de red del endpoint dentro de la VPC.] / D=Utilizar un endpoint de S3 Accelerate [Utiliza un endpoint de servicio público y no proporciona acceso mediante una IP privada.]
- correct: C
- learning.reason: La VPN puede conectarse a las interfaces de red del endpoint dentro de la VPC.
- learning.concept: Compruebe conjuntamente la resolución DNS del endpoint, las reglas 443/TCP y la ruta desde la VPN.
### fr
- title: Connexion privée à S3 depuis un environnement sur site
- prompt: Un client de sauvegarde sur site atteint un VPC via un VPN. Il doit appeler l’API S3 en utilisant une adresse IP privée de destination, tout en interdisant la connectivité Internet et les connexions aux adresses IP publiques de S3.
- choices: A=Utiliser directement l’endpoint de passerelle S3 dans le VPC via le VPN [Les endpoints de passerelle ne peuvent pas être utilisés de manière transitive depuis un environnement sur site.] / B=Accéder à l’endpoint public S3 via un NAT public [L’adresse IP de destination ne serait pas privée et l’exigence ne serait donc pas respectée.] / C=Atteindre les adresses IP privées d’un endpoint d’interface S3 [Le VPN peut se connecter aux interfaces réseau de l’endpoint dans le VPC.] / D=Utiliser un endpoint S3 Accelerate [Cette solution utilise un endpoint de service public et ne permet pas un accès via une adresse IP privée.]
- correct: C
- learning.reason: Le VPN peut se connecter aux interfaces réseau de l’endpoint dans le VPC.
- learning.concept: Vérifiez ensemble la résolution DNS de l’endpoint, les règles 443/TCP et la route depuis le VPN.
### it
- title: Connessione privata a S3 dall’ambiente on-premises
- prompt: Un client di backup on-premises raggiunge una VPC tramite una VPN. Deve chiamare l’API S3 utilizzando un IP privato di destinazione, vietando sia la connettività Internet sia le connessioni agli IP pubblici di S3.
- choices: A=Utilizzare direttamente l’endpoint gateway S3 nella VPC tramite la VPN [Gli endpoint gateway non possono essere utilizzati in modo transitivo dall’ambiente on-premises.] / B=Raggiungere l’endpoint pubblico S3 tramite un NAT pubblico [L’IP di destinazione non sarebbe privato, quindi il requisito non sarebbe soddisfatto.] / C=Raggiungere gli indirizzi IP privati di un endpoint di interfaccia S3 [La VPN può connettersi alle interfacce di rete dell’endpoint all’interno della VPC.] / D=Utilizzare un endpoint S3 Accelerate [Questa soluzione utilizza un endpoint di servizio pubblico e non consente l’accesso tramite IP privato.]
- correct: C
- learning.reason: La VPN può connettersi alle interfacce di rete dell’endpoint all’interno della VPC.
- learning.concept: Verificare insieme la risoluzione DNS dell’endpoint, le regole 443/TCP e la route proveniente dalla VPN.
### ko
- title: 온프레미스에서 S3로의 프라이빗 연결
- prompt: 온프레미스 백업 클라이언트는 VPN을 통해 VPC에 도달한다. 인터넷 연결과 S3 퍼블릭 IP 주소로의 연결을 모두 금지하면서 프라이빗 IP 주소를 대상으로 S3 API를 호출해야 한다.
- choices: A=VPN을 통해 VPC의 S3 게이트웨이 엔드포인트를 직접 사용한다 [온프레미스에서는 게이트웨이 엔드포인트를 전이 방식으로 사용할 수 없다.] / B=퍼블릭 NAT를 통해 S3 퍼블릭 엔드포인트로 나간다 [통신 대상 IP가 프라이빗 IP가 아니므로 요구 사항을 충족하지 못한다.] / C=S3 인터페이스 엔드포인트의 프라이빗 IP 주소에 연결한다 [VPN에서 VPC 내부의 엔드포인트 네트워크 인터페이스로 연결할 수 있다.] / D=S3 Accelerate 엔드포인트를 사용한다 [퍼블릭 서비스 엔드포인트를 사용하므로 프라이빗 IP를 통한 연결이 아니다.]
- correct: C
- learning.reason: VPN에서 VPC 내부의 엔드포인트 네트워크 인터페이스로 연결할 수 있다.
- learning.concept: 엔드포인트 DNS 확인, 443/TCP 규칙, VPN에서의 경로를 함께 확인해야 한다.
### pt
- title: Conexão privada do ambiente local ao S3
- prompt: Um cliente de backup no ambiente local chega a uma VPC por meio de uma VPN. Ele deve chamar a API do S3 usando um IP privado de destino, com a conectividade com a Internet e as conexões com IPs públicos do S3 proibidas.
- choices: A=Usar diretamente o endpoint de gateway do S3 na VPC pela VPN [Endpoints de gateway não podem ser usados de forma transitiva pelo ambiente local.] / B=Sair para o endpoint público do S3 por meio de um NAT público [O IP de destino não seria privado, portanto o requisito não seria atendido.] / C=Alcançar os IPs privados de um endpoint de interface do S3 [A VPN pode se conectar às interfaces de rede do endpoint dentro da VPC.] / D=Usar um endpoint do S3 Accelerate [Isso usa um endpoint de serviço público e não fornece acesso por IP privado.]
- correct: C
- learning.reason: A VPN pode se conectar às interfaces de rede do endpoint dentro da VPC.
- learning.concept: Verifique conjuntamente a resolução de DNS do endpoint, as regras de 443/TCP e a rota proveniente da VPN.
### zh-CN
- title: 从本地环境私密连接到 S3
- prompt: 本地环境中的备份客户端通过 VPN 到达 VPC。它必须使用私有 IP 地址调用 S3 API，并且禁止使用互联网连接以及连接到 S3 公有 IP 地址。
- choices: A=通过 VPN 直接使用 VPC 中的 S3 网关端点 [本地环境无法通过传递方式使用网关端点。] / B=通过公有 NAT 访问 S3 公有端点 [目标 IP 不是私有 IP，因此不满足要求。] / C=访问 S3 接口端点的私有 IP 地址 [VPN 可以连接到 VPC 内的端点网络接口。] / D=使用 S3 Accelerate 端点 [这会使用公有服务端点，无法通过私有 IP 访问。]
- correct: C
- learning.reason: VPN 可以连接到 VPC 内的端点网络接口。
- learning.concept: 需要结合检查端点 DNS 解析、443/TCP 规则以及从 VPN 出发的路由。
### zh-TW
- title: 從內部部署環境私密連線至 S3
- prompt: 內部部署環境的備份用戶端透過 VPN 到達 VPC。它必須使用私有 IP 位址呼叫 S3 API，並且禁止使用網際網路連線及連線至 S3 公開 IP 位址。
- choices: A=透過 VPN 直接使用 VPC 中的 S3 閘道端點 [內部部署環境無法以轉遞方式使用閘道端點。] / B=透過公有 NAT 存取 S3 公開端點 [目的地 IP 不是私有 IP，因此不符合要求。] / C=連線至 S3 介面端點的私有 IP 位址 [VPN 可以連線至 VPC 內的端點網路介面。] / D=使用 S3 Accelerate 端點 [這會使用公開服務端點，無法透過私有 IP 存取。]
- correct: C
- learning.reason: VPN 可以連線至 VPC 內的端點網路介面。
- learning.concept: 應一併檢查端點 DNS 解析、443/TCP 規則，以及從 VPN 出發的路由。

## ans-c01-practice-07@1 (correct C)

### ja
- title: VPNの優先経路
- prompt: 同じ宛先プレフィックスを、同じTransit GatewayルートテーブルにDirect ConnectゲートウェイとSite-to-Site VPNからBGPで伝播している。平時はDirect Connectを使い、消失時は待機系VPNに切り替えたい。
- choices: A=VPNにより具体的なプレフィックスを広告する [最長一致により平時からVPNを選び得る。] / B=送信元VPCにVPN専用のIGW経路を追加する [Transit Gateway内の伝播ルート選択は制御しない。] / C=静的ルートで上書きせず両BGP伝播を維持し、Direct Connect経路の撤回でVPN経路に切り替わることを検証する [同一プレフィックスの伝播ルート優先順と撤回を使える。] / D=Direct Connectアタッチメントへの同一プレフィックスの静的ルートを追加する [静的経路が優先され、BGPの撤回だけでは固定経路が消えない。]
- correct: C
- learning.reason: 同一プレフィックスの伝播ルート優先順と撤回を使える。
- learning.concept: Transit Gatewayでは最長一致と同一プレフィックス時の経路種別優先を分けて確認する。
### en
- title: Preferred VPN route
- prompt: The same destination prefix is propagated through BGP from a Direct Connect gateway and a Site-to-Site VPN into the same Transit Gateway route table. Direct Connect should be used during normal operation, and traffic should fail over to the standby VPN when Direct Connect is unavailable.
- choices: A=Advertise a more specific prefix through the VPN [Longest-prefix matching could cause the VPN to be selected during normal operation.] / B=Add a VPN-specific IGW route in the source VPC [This does not control route selection among propagated routes in the Transit Gateway.] / C=Keep both BGP propagations without overriding them with a static route, and verify that withdrawing the Direct Connect route switches traffic to the VPN route [This uses the route preference and withdrawal behavior for propagated routes with the same prefix.] / D=Add a static route for the same prefix to the Direct Connect attachment [The static route takes precedence, so withdrawing BGP advertisements alone does not remove the fixed route.]
- correct: C
- learning.reason: This uses route preference and withdrawal behavior for propagated routes with the same prefix.
- learning.concept: With a Transit Gateway, distinguish longest-prefix matching from route-type preference for routes with the same prefix.
### de
- title: Bevorzugte VPN-Route
- prompt: Dasselbe Zielpräfix wird über BGP von einem Direct Connect-Gateway und einem Site-to-Site VPN in dieselbe Transit Gateway-Routingtabelle propagiert. Im Normalbetrieb soll Direct Connect verwendet werden; bei einem Ausfall soll auf das Standby-VPN umgeschaltet werden.
- choices: A=Über das VPN ein spezifischeres Präfix annoncieren [Durch die Übereinstimmung mit dem längsten Präfix könnte im Normalbetrieb das VPN ausgewählt werden.] / B=In der Quell-VPC eine IGW-Route ausschließlich für das VPN hinzufügen [Damit wird die Auswahl zwischen propagierten Routen in Transit Gateway nicht gesteuert.] / C=Beide BGP-Propagierungen beibehalten, ohne sie durch eine statische Route zu überschreiben, und überprüfen, dass der Rückzug der Direct Connect-Route auf die VPN-Route umschaltet [Damit werden die Routenpräferenz und das Rückzugsverhalten propagierter Routen mit demselben Präfix genutzt.] / D=Eine statische Route mit demselben Präfix zum Direct Connect-Attachment hinzufügen [Die statische Route hat Vorrang, sodass der Rückzug von BGP allein die feste Route nicht entfernt.]
- correct: C
- learning.reason: Damit werden die Routenpräferenz und das Rückzugsverhalten propagierter Routen mit demselben Präfix genutzt.
- learning.concept: Unterscheiden Sie bei Transit Gateway zwischen der Übereinstimmung mit dem längsten Präfix und der Priorität des Routentyps bei identischen Präfixen.
### es
- title: Ruta preferida de la VPN
- prompt: El mismo prefijo de destino se propaga mediante BGP desde una gateway de Direct Connect y una Site-to-Site VPN a la misma tabla de enrutamiento de Transit Gateway. En condiciones normales se debe utilizar Direct Connect y, cuando desaparezca Direct Connect, se debe cambiar a la VPN en espera.
- choices: A=Anunciar un prefijo más específico mediante la VPN [La coincidencia del prefijo más largo podría hacer que se seleccionara la VPN en condiciones normales.] / B=Añadir en la VPC de origen una ruta IGW exclusiva para la VPN [Esto no controla la selección entre las rutas propagadas en Transit Gateway.] / C=Mantener ambas propagaciones BGP sin sobrescribirlas con una ruta estática y comprobar que retirar la ruta de Direct Connect cambia a la ruta de la VPN [Esto utiliza la preferencia y el comportamiento de retirada de las rutas propagadas con el mismo prefijo.] / D=Añadir al attachment de Direct Connect una ruta estática con el mismo prefijo [La ruta estática tiene prioridad, por lo que retirar BGP por sí solo no elimina la ruta fija.]
- correct: C
- learning.reason: Esto utiliza la preferencia y el comportamiento de retirada de las rutas propagadas con el mismo prefijo.
- learning.concept: En Transit Gateway, distinga entre la coincidencia del prefijo más largo y la prioridad del tipo de ruta cuando los prefijos son iguales.
### fr
- title: Route préférée du VPN
- prompt: Le même préfixe de destination est propagé via BGP par une passerelle Direct Connect et un Site-to-Site VPN vers la même table de routage Transit Gateway. Direct Connect doit être utilisé en fonctionnement normal et le trafic doit basculer vers le VPN de secours lorsque Direct Connect disparaît.
- choices: A=Annoncer un préfixe plus spécifique via le VPN [La correspondance du préfixe le plus long pourrait entraîner la sélection du VPN en fonctionnement normal.] / B=Ajouter dans le VPC source une route IGW dédiée au VPN [Cela ne contrôle pas la sélection entre les routes propagées dans Transit Gateway.] / C=Conserver les deux propagations BGP sans les remplacer par une route statique et vérifier que le retrait de la route Direct Connect provoque le basculement vers la route VPN [Cette solution exploite la préférence et le retrait des routes propagées avec le même préfixe.] / D=Ajouter une route statique portant le même préfixe vers l’attachement Direct Connect [La route statique est prioritaire ; le retrait de BGP seul ne supprimera donc pas la route fixe.]
- correct: C
- learning.reason: Cette solution exploite la préférence et le retrait des routes propagées avec le même préfixe.
- learning.concept: Avec Transit Gateway, distinguez la correspondance du préfixe le plus long de la priorité des types de routes lorsque les préfixes sont identiques.
### it
- title: Route preferenziale della VPN
- prompt: Lo stesso prefisso di destinazione viene propagato tramite BGP da un gateway Direct Connect e da una Site-to-Site VPN nella stessa tabella di routing Transit Gateway. In condizioni normali deve essere utilizzato Direct Connect e, quando Direct Connect scompare, il traffico deve passare alla VPN di standby.
- choices: A=Annunciare un prefisso più specifico tramite la VPN [La corrispondenza con il prefisso più lungo potrebbe far selezionare la VPN in condizioni normali.] / B=Aggiungere nella VPC di origine una route IGW dedicata alla VPN [Questa soluzione non controlla la selezione tra le route propagate in Transit Gateway.] / C=Mantenere entrambe le propagazioni BGP senza sovrascriverle con una route statica e verificare che il ritiro della route Direct Connect faccia passare il traffico alla route VPN [Questa soluzione utilizza la preferenza e il comportamento di ritiro delle route propagate con lo stesso prefisso.] / D=Aggiungere all’attaccamento Direct Connect una route statica con lo stesso prefisso [La route statica ha la precedenza, quindi il solo ritiro di BGP non rimuove la route fissa.]
- correct: C
- learning.reason: Questa soluzione utilizza la preferenza e il comportamento di ritiro delle route propagate con lo stesso prefisso.
- learning.concept: In Transit Gateway, distinguere la corrispondenza con il prefisso più lungo dalla priorità del tipo di route per route con lo stesso prefisso.
### ko
- title: VPN 우선 경로
- prompt: 동일한 대상 프리픽스가 Direct Connect 게이트웨이와 Site-to-Site VPN에서 BGP를 통해 동일한 Transit Gateway 라우팅 테이블로 전파되고 있다. 평상시에는 Direct Connect를 사용하고, Direct Connect가 사라지면 대기 VPN으로 전환해야 한다.
- choices: A=VPN에서 더 구체적인 프리픽스를 광고한다 [최장 프리픽스 일치로 인해 평상시에도 VPN이 선택될 수 있다.] / B=소스 VPC에 VPN 전용 IGW 경로를 추가한다 [Transit Gateway 내부에서 전파된 경로의 선택을 제어하지 못한다.] / C=정적 경로로 덮어쓰지 않고 두 BGP 전파를 유지하며, Direct Connect 경로를 철회하면 VPN 경로로 전환되는지 확인한다 [동일한 프리픽스의 전파 경로 우선순위와 철회 동작을 활용할 수 있다.] / D=Direct Connect 연결에 동일한 프리픽스의 정적 경로를 추가한다 [정적 경로가 우선되므로 BGP 철회만으로는 고정 경로가 제거되지 않는다.]
- correct: C
- learning.reason: 동일한 프리픽스의 전파 경로 우선순위와 철회 동작을 활용할 수 있다.
- learning.concept: Transit Gateway에서는 최장 프리픽스 일치와 동일한 프리픽스에서의 경로 유형 우선순위를 구분해야 한다.
### pt
- title: Rota preferencial da VPN
- prompt: O mesmo prefixo de destino é propagado por BGP de um gateway do Direct Connect e de uma Site-to-Site VPN para a mesma tabela de rotas do Transit Gateway. O Direct Connect deve ser usado normalmente, e o tráfego deve alternar para a VPN de espera quando o Direct Connect desaparecer.
- choices: A=Anunciar um prefixo mais específico pela VPN [A correspondência de prefixo mais longo pode fazer com que a VPN seja selecionada normalmente.] / B=Adicionar uma rota de IGW exclusiva para a VPN na VPC de origem [Isso não controla a seleção entre as rotas propagadas no Transit Gateway.] / C=Manter as duas propagações BGP sem substituí-las por uma rota estática e verificar se a retirada da rota do Direct Connect alterna para a rota da VPN [Isso usa a preferência e o comportamento de retirada das rotas propagadas com o mesmo prefixo.] / D=Adicionar uma rota estática para o mesmo prefixo ao anexo do Direct Connect [A rota estática terá prioridade, portanto a retirada do BGP sozinha não removerá a rota fixa.]
- correct: C
- learning.reason: Isso usa a preferência e o comportamento de retirada das rotas propagadas com o mesmo prefixo.
- learning.concept: No Transit Gateway, diferencie a correspondência de prefixo mais longo da prioridade por tipo de rota para rotas com o mesmo prefixo.
### zh-CN
- title: VPN 的首选路由
- prompt: 同一个目标前缀通过 BGP 从 Direct Connect 网关和 Site-to-Site VPN 传播到同一个 Transit Gateway 路由表。正常情况下应使用 Direct Connect，Direct Connect 消失时应切换到备用 VPN。
- choices: A=通过 VPN 通告更具体的前缀 [最长前缀匹配可能导致正常情况下选择 VPN。] / B=在源 VPC 中添加专用于 VPN 的 IGW 路由 [这无法控制 Transit Gateway 中传播路由之间的选择。] / C=不使用静态路由覆盖，保持两条 BGP 传播路由，并验证撤回 Direct Connect 路由后会切换到 VPN 路由 [这利用了相同前缀的传播路由优先级和撤回行为。] / D=向 Direct Connect 连接添加相同前缀的静态路由 [静态路由会优先，因此仅撤回 BGP 通告不会删除固定路由。]
- correct: C
- learning.reason: 这利用了相同前缀的传播路由优先级和撤回行为。
- learning.concept: 在 Transit Gateway 中，需要区分最长前缀匹配与相同前缀下的路由类型优先级。
### zh-TW
- title: VPN 的偏好路由
- prompt: 相同的目的地前綴透過 BGP 從 Direct Connect 閘道和 Site-to-Site VPN 傳播至同一個 Transit Gateway 路由表。平時應使用 Direct Connect，Direct Connect 消失時應切換至備援 VPN。
- choices: A=透過 VPN 廣告更具體的前綴 [最長前綴比對可能導致平時選取 VPN。] / B=在來源 VPC 中新增專用於 VPN 的 IGW 路由 [這無法控制 Transit Gateway 內傳播路由之間的選擇。] / C=不以靜態路由覆寫，維持兩個 BGP 傳播，並驗證撤回 Direct Connect 路由後會切換至 VPN 路由 [這利用相同前綴的傳播路由優先順序與撤回行為。] / D=在 Direct Connect 連線上新增相同前綴的靜態路由 [靜態路由會優先，因此僅撤回 BGP 廣告不會移除固定路由。]
- correct: C
- learning.reason: 這利用相同前綴的傳播路由優先順序與撤回行為。
- learning.concept: 在 Transit Gateway 中，應區分最長前綴比對與相同前綴下的路由類型優先順序。

## ans-c01-practice-08@1 (correct B,E)

### ja
- title: 拠点送信と戻りの経路
- prompt: 複数拠点が二つの経路でAWSに接続する。AWS向けと拠点向けで同じ経路を優先したい。拠点ルーターでは受信した経路のLocal Preferenceが設定でき、AWSは同じ長さのBGP経路から短いAS_PATHを優先する構成である。どの二つを行うか。
- choices: A=主系からAWSへ広告する経路だけをprependする [戻りが待機系を優先し得る。] / B=拠点で主系から受信した経路のLocal Preferenceを上げる [拠点からAWSへの経路選択を制御する。] / C=待機系から受信した経路のLocal Preferenceを上げる [拠点が待機系を優先する。] / D=両方向に同じセキュリティグループを設定する [パケット許可はBGPのベストパスを選ばない。] / E=拠点から待機系へ広告する経路にAS_PATH prependを設定する [AWSから拠点への戻りで待機系を不利にする。]
- correct: B,E
- learning.reason: 拠点からAWSへの経路選択を制御する。 AWSから拠点への戻りで待機系を不利にする。
- learning.concept: 送信方向と受信方向のポリシーを分け、両方向のフェイルオーバーを検証する。
### en
- title: Outbound and return paths to sites
- prompt: Several sites connect to AWS through two paths. The same path should be preferred in both the AWS-bound and site-bound directions. The site routers can set the Local Preference of received routes, and AWS is configured to prefer the shorter AS_PATH among BGP routes of equal length. Which two actions should be taken?
- choices: A=Prepend only the routes advertised from the primary path to AWS [The return path could then prefer the standby path.] / B=Increase the Local Preference of routes received from the primary path at the sites [This controls route selection from the sites toward AWS.] / C=Increase the Local Preference of routes received from the standby path [The sites would prefer the standby path.] / D=Configure the same security group in both directions [Packet-permission rules do not select the BGP best path.] / E=Configure AS_PATH prepend on routes advertised from the sites toward the standby path [This makes the standby path less preferred for return traffic from AWS to the sites.]
- correct: B,E
- learning.reason: Control route selection from the sites toward AWS, and make the standby path less preferred for return traffic from AWS to the sites.
- learning.concept: Separate policies for outbound and inbound directions, and verify failover in both directions.
### de
- title: Ausgehende und Rückwege zu den Standorten
- prompt: Mehrere Standorte sind über zwei Pfade mit AWS verbunden. Sowohl in Richtung AWS als auch in Richtung der Standorte soll derselbe Pfad bevorzugt werden. Die Router der Standorte können die Local Preference empfangener Routen festlegen, und AWS ist so konfiguriert, dass bei gleich langen BGP-Routen der kürzere AS_PATH bevorzugt wird. Welche zwei Maßnahmen sollten durchgeführt werden?
- choices: A=Nur den von der primären Route zu AWS angekündigten Routen ein Prepend hinzufügen [Der Rückweg könnte dann den Standby-Pfad bevorzugen.] / B=Die Local Preference der an den Standorten von der primären Route empfangenen Routen erhöhen [Damit wird die Routenauswahl von den Standorten zu AWS gesteuert.] / C=Die Local Preference der von der Standby-Route empfangenen Routen erhöhen [Die Standorte würden dann den Standby-Pfad bevorzugen.] / D=In beiden Richtungen dieselbe Sicherheitsgruppe konfigurieren [Paketberechtigungen wählen nicht den besten BGP-Pfad aus.] / E=Für die von den Standorten zum Standby-Pfad angekündigten Routen AS_PATH-Prepending konfigurieren [Dadurch wird der Standby-Pfad für den Rückverkehr von AWS zu den Standorten weniger bevorzugt.]
- correct: B,E
- learning.reason: Die Routenauswahl von den Standorten zu AWS steuern und den Standby-Pfad für den Rückverkehr von AWS zu den Standorten weniger bevorzugt machen.
- learning.concept: Trennen Sie die Richtlinien für ausgehenden und eingehenden Datenverkehr und überprüfen Sie das Failover in beiden Richtungen.
### es
- title: Rutas de salida y retorno hacia los sitios
- prompt: Varios sitios se conectan a AWS mediante dos rutas. Se debe preferir la misma ruta tanto hacia AWS como hacia los sitios. Los routers de los sitios pueden establecer la Local Preference de las rutas recibidas, y AWS está configurado para preferir el AS_PATH más corto entre las rutas BGP de igual longitud. ¿Qué dos acciones se deben realizar?
- choices: A=Aplicar prepend únicamente a las rutas anunciadas desde la ruta principal hacia AWS [La ruta de retorno podría preferir entonces la ruta en espera.] / B=Aumentar la Local Preference de las rutas recibidas desde la ruta principal en los sitios [Esto controla la selección de rutas desde los sitios hacia AWS.] / C=Aumentar la Local Preference de las rutas recibidas desde la ruta en espera [Los sitios preferirían la ruta en espera.] / D=Configurar el mismo grupo de seguridad en ambas direcciones [Las reglas de permisos de paquetes no seleccionan la mejor ruta BGP.] / E=Configurar AS_PATH prepend en las rutas anunciadas desde los sitios hacia la ruta en espera [Esto hace que la ruta en espera sea menos preferible para el tráfico de retorno de AWS hacia los sitios.]
- correct: B,E
- learning.reason: Controlar la selección de rutas desde los sitios hacia AWS y hacer que la ruta en espera sea menos preferible para el tráfico de retorno de AWS hacia los sitios.
- learning.concept: Separe las políticas de las direcciones de salida y entrada y valide la conmutación por error en ambas direcciones.
### fr
- title: Chemins sortant et retour vers les sites
- prompt: Plusieurs sites se connectent à AWS par deux chemins. Le même chemin doit être préféré dans la direction vers AWS et dans la direction vers les sites. Les routeurs des sites peuvent définir la Local Preference des routes reçues et AWS est configuré pour préférer l’AS_PATH le plus court parmi les routes BGP de même longueur. Quelles sont les deux actions à effectuer ?
- choices: A=Appliquer un prepend uniquement aux routes annoncées du chemin principal vers AWS [Le chemin de retour pourrait alors préférer le chemin de secours.] / B=Augmenter la Local Preference des routes reçues du chemin principal sur les sites [Cela contrôle la sélection des routes des sites vers AWS.] / C=Augmenter la Local Preference des routes reçues du chemin de secours [Les sites préféreraient alors le chemin de secours.] / D=Configurer le même groupe de sécurité dans les deux directions [Les règles d’autorisation des paquets ne sélectionnent pas le meilleur chemin BGP.] / E=Configurer un prepend AS_PATH sur les routes annoncées des sites vers le chemin de secours [Cela rend le chemin de secours moins préférable pour le trafic de retour d’AWS vers les sites.]
- correct: B,E
- learning.reason: Contrôler la sélection des routes des sites vers AWS et rendre le chemin de secours moins préférable pour le trafic de retour d’AWS vers les sites.
- learning.concept: Séparez les politiques des directions sortante et entrante, puis vérifiez le basculement dans les deux directions.
### it
- title: Percorsi in uscita e di ritorno verso i siti
- prompt: Più siti si connettono ad AWS tramite due percorsi. Lo stesso percorso deve essere preferito sia verso AWS sia verso i siti. I router dei siti possono impostare la Local Preference delle route ricevute e AWS è configurato per preferire l’AS_PATH più breve tra le route BGP della stessa lunghezza. Quali due azioni devono essere eseguite?
- choices: A=Applicare il prepend solo alle route annunciate dal percorso principale verso AWS [Il percorso di ritorno potrebbe quindi preferire il percorso di standby.] / B=Aumentare la Local Preference delle route ricevute dal percorso principale presso i siti [Questo controlla la selezione delle route dai siti verso AWS.] / C=Aumentare la Local Preference delle route ricevute dal percorso di standby [I siti preferirebbero il percorso di standby.] / D=Configurare lo stesso gruppo di sicurezza in entrambe le direzioni [Le regole di autorizzazione dei pacchetti non selezionano il percorso BGP migliore.] / E=Configurare il prepend AS_PATH sulle route annunciate dai siti verso il percorso di standby [Questo rende il percorso di standby meno preferibile per il traffico di ritorno da AWS verso i siti.]
- correct: B,E
- learning.reason: Controllare la selezione delle route dai siti verso AWS e rendere il percorso di standby meno preferibile per il traffico di ritorno da AWS verso i siti.
- learning.concept: Separare le policy delle direzioni in uscita e in entrata e verificare il failover in entrambe le direzioni.
### ko
- title: 사이트 송신 및 반환 경로
- prompt: 여러 사이트가 두 개의 경로로 AWS에 연결된다. AWS 방향과 사이트 방향 모두에서 동일한 경로를 우선 사용해야 한다. 사이트 라우터는 수신한 경로의 Local Preference를 설정할 수 있으며, AWS는 길이가 같은 BGP 경로 중 더 짧은 AS_PATH를 우선하도록 구성되어 있다. 어떤 두 가지 작업을 수행해야 하는가?
- choices: A=주 경로에서 AWS로 광고하는 경로에만 prepend를 적용한다 [반환 경로에서 대기 경로가 우선될 수 있다.] / B=사이트에서 주 경로로부터 수신한 경로의 Local Preference를 높인다 [사이트에서 AWS로 향하는 경로 선택을 제어한다.] / C=대기 경로에서 수신한 경로의 Local Preference를 높인다 [사이트가 대기 경로를 우선하게 된다.] / D=양방향에 동일한 보안 그룹을 설정한다 [패킷 허용 규칙은 BGP 최적 경로를 선택하지 않는다.] / E=사이트에서 대기 경로로 광고하는 경로에 AS_PATH prepend를 설정한다 [AWS에서 사이트로 돌아가는 트래픽에서 대기 경로를 불리하게 만든다.]
- correct: B,E
- learning.reason: 사이트에서 AWS로 향하는 경로 선택을 제어하고, AWS에서 사이트로 돌아가는 트래픽에서 대기 경로를 불리하게 만든다.
- learning.concept: 송신 방향과 수신 방향의 정책을 분리하고 양방향 장애 조치를 검증한다.
### pt
- title: Caminhos de saída e retorno para os sites
- prompt: Vários sites se conectam à AWS por dois caminhos. O mesmo caminho deve ser preferido tanto na direção para a AWS quanto na direção para os sites. Os roteadores dos sites podem definir a Local Preference das rotas recebidas, e a AWS está configurada para preferir o AS_PATH mais curto entre rotas BGP de mesmo comprimento. Quais duas ações devem ser executadas?
- choices: A=Aplicar prepend somente às rotas anunciadas do caminho principal para a AWS [O caminho de retorno pode passar a preferir o caminho de espera.] / B=Aumentar a Local Preference das rotas recebidas do caminho principal nos sites [Isso controla a seleção de rotas dos sites para a AWS.] / C=Aumentar a Local Preference das rotas recebidas do caminho de espera [Os sites passarão a preferir o caminho de espera.] / D=Configurar o mesmo grupo de segurança nas duas direções [As regras de permissão de pacotes não selecionam o melhor caminho BGP.] / E=Configurar AS_PATH prepend nas rotas anunciadas dos sites para o caminho de espera [Isso torna o caminho de espera menos preferível para o tráfego de retorno da AWS para os sites.]
- correct: B,E
- learning.reason: Controlar a seleção de rotas dos sites para a AWS e tornar o caminho de espera menos preferível para o tráfego de retorno da AWS para os sites.
- learning.concept: Separe as políticas das direções de saída e entrada e valide o failover nas duas direções.
### zh-CN
- title: 站点出站与返回路径
- prompt: 多个站点通过两条路径连接到 AWS。希望 AWS 出站方向和发往站点的方向都优先使用同一条路径。站点路由器可以设置所接收路由的 Local Preference，并且 AWS 配置为在长度相同的 BGP 路由中优先选择较短的 AS_PATH。应执行哪两项操作？
- choices: A=仅对从主路径向 AWS 通告的路由执行 prepend [返回路径可能会优先选择备用路径。] / B=提高站点从主路径接收的路由的 Local Preference [这可以控制从站点到 AWS 的路由选择。] / C=提高从备用路径接收的路由的 Local Preference [站点会优先选择备用路径。] / D=在两个方向配置相同的安全组 [数据包许可规则不会选择 BGP 最佳路径。] / E=对站点向备用路径通告的路由配置 AS_PATH prepend [这会使 AWS 返回站点的流量降低对备用路径的偏好。]
- correct: B,E
- learning.reason: 控制站点到 AWS 的路由选择，并使 AWS 返回站点的流量降低对备用路径的偏好。
- learning.concept: 分别处理出站和入站方向的策略，并验证两个方向的故障转移。
### zh-TW
- title: 站點送出與返回路徑
- prompt: 多個站點透過兩條路徑連線至 AWS。希望往 AWS 的送出方向與往站點的方向都優先使用同一條路徑。站點路由器可以設定所接收路由的 Local Preference，且 AWS 設定為在長度相同的 BGP 路由中優先選擇較短的 AS_PATH。應採取哪兩項操作？
- choices: A=只對從主要路徑向 AWS 廣告的路由執行 prepend [返回路徑可能會優先選擇備援路徑。] / B=提高站點從主要路徑接收之路由的 Local Preference [這可以控制從站點至 AWS 的路由選擇。] / C=提高從備援路徑接收之路由的 Local Preference [站點會優先選擇備援路徑。] / D=在兩個方向設定相同的安全群組 [封包允許規則不會選擇 BGP 最佳路徑。] / E=對站點向備援路徑廣告的路由設定 AS_PATH prepend [這會使 AWS 返回站點的流量降低對備援路徑的偏好。]
- correct: B,E
- learning.reason: 控制站點至 AWS 的路由選擇，並使 AWS 返回站點的流量降低對備援路徑的偏好。
- learning.concept: 分開處理送出與輸入方向的策略，並驗證兩個方向的故障轉移。

## ans-c01-practice-09@1 (correct A)

### ja
- title: オンプレミス側の名前をクラウドから引く
- prompt: VPC内サービスは拠点の社内DNSが管理する名前を使う。VPCの他の名前解決は維持し、該当する社内ドメインだけを冗長な拠点DNSに転送したい。
- choices: A=Resolverアウトバウンドエンドポイントを作り、社内ドメインの転送ルールをVPCに関連付ける [VPCのResolverから該当する名前だけ拠点のDNSへ転送できる。] / B=社内ドメインを公開ホストゾーンに移す [プライベートな委任の維持と、拠点DNSによる解決を実現しない。] / C=VPCのデフォルトルートを拠点へ変更する [転送するDNSドメインのルールは作られない。] / D=インバウンドエンドポイントを作るだけにする [問い合わせを受ける方向でありVPC発の転送にはならない。]
- correct: A
- learning.reason: VPCのResolverから該当する名前だけ拠点のDNSへ転送できる。
- learning.concept: 方向は問い合わせの送信元から考え、エンドポイントの疎通とルールの関連付けを別々に確認する。
### en
- title: Resolving On-Premises Names from the Cloud
- prompt: Services in the VPC use names managed by the site's internal DNS. The organization wants to preserve resolution for all other VPC names and forward only the relevant internal domain to redundant site DNS servers.
- choices: A=Create a Resolver outbound endpoint and associate a forwarding rule for the internal domain with the VPC [The VPC Resolver can forward only the relevant names to the site's DNS servers.] / B=Move the internal domain to a public hosted zone [This does not preserve private delegation or enable resolution by the site's DNS servers.] / C=Change the VPC's default route to point to the site [This does not create a rule for forwarding a DNS domain.] / D=Create only an inbound endpoint [This endpoint receives queries; it does not forward queries originating from the VPC.]
- correct: A
- learning.reason: The VPC Resolver can forward only the relevant names to the site's DNS servers.
- learning.concept: Determine the direction from the source of the query, then verify endpoint connectivity and rule association separately.
### de
- title: On-Premises-Namen aus der Cloud auflösen
- prompt: Die Services in der VPC verwenden Namen, die vom internen DNS des Standorts verwaltet werden. Die Auflösung aller anderen VPC-Namen soll erhalten bleiben, und nur die betreffende interne Domäne soll an redundante DNS-Server des Standorts weitergeleitet werden.
- choices: A=Einen ausgehenden Resolver-Endpunkt erstellen und eine Weiterleitungsregel für die interne Domäne mit der VPC verknüpfen [Der VPC-Resolver kann nur die betreffenden Namen an die DNS-Server des Standorts weiterleiten.] / B=Die interne Domäne in eine öffentliche gehostete Zone verschieben [Dadurch bleiben weder die private Delegierung noch die Auflösung durch die DNS-Server des Standorts erhalten.] / C=Die Standardroute der VPC so ändern, dass sie auf den Standort zeigt [Dadurch wird keine Regel für die Weiterleitung einer DNS-Domäne erstellt.] / D=Nur einen eingehenden Endpunkt erstellen [Dieser empfängt Abfragen, leitet aber keine aus der VPC stammenden Abfragen weiter.]
- correct: A
- learning.reason: Der VPC-Resolver kann nur die betreffenden Namen an die DNS-Server des Standorts weiterleiten.
- learning.concept: Bestimmen Sie die Richtung anhand der Quelle der Abfrage und prüfen Sie anschließend die Endpunktkonnektivität und die Regelverknüpfung getrennt.
### es
- title: Resolver nombres locales desde la nube
- prompt: Los servicios de la VPC utilizan nombres administrados por el DNS interno del sitio. Se debe mantener la resolución de los demás nombres de la VPC y reenviar únicamente el dominio interno correspondiente a servidores DNS redundantes del sitio.
- choices: A=Crear un punto de conexión saliente de Resolver y asociar a la VPC una regla de reenvío para el dominio interno [El Resolver de la VPC puede reenviar únicamente los nombres correspondientes a los servidores DNS del sitio.] / B=Mover el dominio interno a una zona alojada pública [Esto no conserva la delegación privada ni permite la resolución mediante los servidores DNS del sitio.] / C=Cambiar la ruta predeterminada de la VPC para que apunte al sitio [Esto no crea una regla para reenviar un dominio DNS.] / D=Crear únicamente un punto de conexión entrante [Recibe consultas, pero no reenvía las consultas originadas en la VPC.]
- correct: A
- learning.reason: El Resolver de la VPC puede reenviar únicamente los nombres correspondientes a los servidores DNS del sitio.
- learning.concept: Determine la dirección según el origen de la consulta y compruebe por separado la conectividad del punto de conexión y la asociación de la regla.
### fr
- title: Résoudre depuis le cloud les noms du réseau sur site
- prompt: Les services du VPC utilisent des noms gérés par le DNS interne du site. Il faut conserver la résolution des autres noms du VPC et transférer uniquement le domaine interne concerné vers des serveurs DNS redondants du site.
- choices: A=Créer un point de terminaison sortant de Resolver et associer au VPC une règle de transfert pour le domaine interne [Le Resolver du VPC peut transférer uniquement les noms concernés vers les serveurs DNS du site.] / B=Déplacer le domaine interne vers une zone hébergée publique [Cela ne préserve pas la délégation privée et ne permet pas la résolution par les serveurs DNS du site.] / C=Modifier la route par défaut du VPC pour la diriger vers le site [Cela ne crée pas de règle de transfert pour un domaine DNS.] / D=Créer uniquement un point de terminaison entrant [Il reçoit les requêtes ; il ne transfère pas les requêtes provenant du VPC.]
- correct: A
- learning.reason: Le Resolver du VPC peut transférer uniquement les noms concernés vers les serveurs DNS du site.
- learning.concept: Déterminez le sens à partir de la source de la requête, puis vérifiez séparément la connectivité du point de terminaison et l’association de la règle.
### it
- title: Risoluzione dal cloud dei nomi on-premises
- prompt: I servizi nella VPC usano nomi gestiti dal DNS interno del sito. È necessario mantenere la risoluzione degli altri nomi della VPC e inoltrare solo il dominio interno pertinente ai server DNS ridondanti del sito.
- choices: A=Creare un endpoint in uscita di Resolver e associare alla VPC una regola di inoltro per il dominio interno [Il Resolver della VPC può inoltrare solo i nomi pertinenti ai server DNS del sito.] / B=Spostare il dominio interno in una zona ospitata pubblica [Questa soluzione non mantiene la delega privata e non consente la risoluzione tramite i server DNS del sito.] / C=Modificare la route predefinita della VPC in modo che punti al sito [Questa soluzione non crea una regola per inoltrare un dominio DNS.] / D=Creare solo un endpoint in ingresso [Riceve le query, ma non inoltra le query originate dalla VPC.]
- correct: A
- learning.reason: Il Resolver della VPC può inoltrare solo i nomi pertinenti ai server DNS del sito.
- learning.concept: Determinare la direzione in base all'origine della query, quindi verificare separatamente la connettività dell'endpoint e l'associazione della regola.
### ko
- title: 클라우드에서 온프레미스 이름 확인
- prompt: VPC의 서비스는 사이트의 내부 DNS가 관리하는 이름을 사용한다. VPC의 다른 이름 확인은 유지하면서 해당 내부 도메인만 이중화된 사이트 DNS 서버로 전달해야 한다.
- choices: A=Resolver 아웃바운드 엔드포인트를 생성하고 내부 도메인의 전달 규칙을 VPC에 연결한다 [VPC Resolver가 해당 이름만 사이트의 DNS 서버로 전달할 수 있다.] / B=내부 도메인을 퍼블릭 호스팅 영역으로 이전한다 [프라이빗 위임을 유지하거나 사이트 DNS 서버를 통한 확인을 구현하지 못한다.] / C=VPC의 기본 경로를 사이트로 변경한다 [DNS 도메인을 전달하는 규칙이 생성되지 않는다.] / D=인바운드 엔드포인트만 생성한다 [쿼리를 수신하는 방향이며 VPC에서 시작된 쿼리를 전달하지 않는다.]
- correct: A
- learning.reason: VPC Resolver가 해당 이름만 사이트의 DNS 서버로 전달할 수 있다.
- learning.concept: 쿼리의 출발지를 기준으로 방향을 판단한 뒤 엔드포인트 연결과 규칙 연결을 별도로 확인한다.
### pt
- title: Resolver nomes locais a partir da nuvem
- prompt: Os serviços na VPC usam nomes gerenciados pelo DNS interno do site. É necessário manter a resolução dos demais nomes da VPC e encaminhar somente o domínio interno relevante para servidores DNS redundantes do site.
- choices: A=Criar um endpoint de saída do Resolver e associar uma regra de encaminhamento do domínio interno à VPC [O Resolver da VPC pode encaminhar somente os nomes relevantes para os servidores DNS do site.] / B=Mover o domínio interno para uma zona hospedada pública [Isso não mantém a delegação privada nem permite a resolução pelos servidores DNS do site.] / C=Alterar a rota padrão da VPC para apontar para o site [Isso não cria uma regra para encaminhar um domínio DNS.] / D=Criar somente um endpoint de entrada [Ele recebe consultas; não encaminha consultas originadas na VPC.]
- correct: A
- learning.reason: O Resolver da VPC pode encaminhar somente os nomes relevantes para os servidores DNS do site.
- learning.concept: Determine a direção pela origem da consulta e verifique separadamente a conectividade do endpoint e a associação da regra.
### zh-CN
- title: 从云端解析本地名称
- prompt: VPC 中的服务使用由站点内部 DNS 管理的名称。要求保留 VPC 中其他名称的解析方式，只将相关的内部域转发到冗余的站点 DNS 服务器。
- choices: A=创建 Resolver 出站端点，并将内部域的转发规则与 VPC 关联 [VPC Resolver 可以仅将相关名称转发到站点 DNS 服务器。] / B=将内部域迁移到公有托管区域 [这既不能保留私有委派，也不能实现由站点 DNS 服务器进行解析。] / C=将 VPC 的默认路由更改为指向站点 [这不会创建转发 DNS 域的规则。] / D=只创建入站端点 [入站端点用于接收查询，不会转发源自 VPC 的查询。]
- correct: A
- learning.reason: VPC Resolver 可以仅将相关名称转发到站点 DNS 服务器。
- learning.concept: 根据查询源确定方向，然后分别确认端点连通性和规则关联。
### zh-TW
- title: 從雲端解析內部部署名稱
- prompt: VPC 中的服務使用由站點內部 DNS 管理的名稱。要求保留 VPC 中其他名稱的解析方式，只將相關的內部網域轉送到備援的站點 DNS 伺服器。
- choices: A=建立 Resolver 出站端點，並將內部網域的轉送規則與 VPC 建立關聯 [VPC Resolver 可以只將相關名稱轉送到站點 DNS 伺服器。] / B=將內部網域移至公有託管區域 [這無法保留私有委派，也無法讓站點 DNS 伺服器進行解析。] / C=將 VPC 的預設路由變更為指向站點 [這不會建立轉送 DNS 網域的規則。] / D=只建立入站端點 [入站端點用於接收查詢，不會轉送來源為 VPC 的查詢。]
- correct: A
- learning.reason: VPC Resolver 可以只將相關名稱轉送到站點 DNS 伺服器。
- learning.concept: 先根據查詢來源判斷方向，再分別確認端點連線能力與規則關聯。

## ans-c01-practice-10@1 (correct B)

### ja
- title: 広い集約経路から隔離網を除外
- prompt: TGWの共有ルートテーブルには拠点への10.40.0.0/16が伝播している。10.40.8.0/24だけはどのアタッチメントにも転送させず、ほかの拠点宛先は維持する。該当/24への別経路はない。
- choices: A=10.0.0.0/8をブラックホールにする [より具体的な/16の経路が残っており/24を遮断できない。] / B=共有テーブルに10.40.8.0/24のブラックホールルートを作る [より具体的な/24が選ばれ、その宛先だけ破棄される。] / C=アタッチメントを別テーブルに移すだけにする [必要な残りの経路や/24の拒否が自動で作成されるわけではない。] / D=10.40.0.0/16の伝播を止める [他の拠点サブネットへの接続も消える。]
- correct: B
- learning.reason: より具体的な/24が選ばれ、その宛先だけ破棄される。
- learning.concept: 伝播経路とブラックホールが競合するときも、先に最長プレフィックス一致を確認する。
### en
- title: Excluding an Isolated Network from a Broad Aggregate Route
- prompt: The shared TGW route table has propagated a route to the site for 10.40.0.0/16. The organization must prevent traffic destined for only 10.40.8.0/24 from being forwarded to any attachment while preserving the other site destinations. There is no alternate route to the /24.
- choices: A=Create a blackhole route for 10.0.0.0/8 [The more specific /16 route remains, so the /24 cannot be blocked.] / B=Create a blackhole route for 10.40.8.0/24 in the shared table [The more specific /24 is selected, and only that destination is discarded.] / C=Only move the attachment to a different table [This does not automatically create the required remaining routes or rejection of the /24.] / D=Stop propagation of 10.40.0.0/16 [Connectivity to the other site subnets would also be removed.]
- correct: B
- learning.reason: The more specific /24 is selected, and only that destination is discarded.
- learning.concept: Even when a propagated route competes with a blackhole route, first check longest-prefix matching.
### de
- title: Ein isoliertes Netzwerk aus einer weit gefassten aggregierten Route ausschließen
- prompt: Die gemeinsam genutzte TGW-Routing-Tabelle enthält durch Propagierung eine Route zum Standort für 10.40.0.0/16. Nur für Datenverkehr mit dem Ziel 10.40.8.0/24 soll die Weiterleitung an irgendeinen Attachment verhindert werden; die übrigen Ziele des Standorts sollen erhalten bleiben. Für das /24 gibt es keine alternative Route.
- choices: A=Eine Blackhole-Route für 10.0.0.0/8 erstellen [Die spezifischere /16-Route bleibt bestehen, sodass das /24 nicht blockiert wird.] / B=In der gemeinsam genutzten Tabelle eine Blackhole-Route für 10.40.8.0/24 erstellen [Das spezifischere /24 wird ausgewählt, und nur dieses Ziel wird verworfen.] / C=Das Attachment lediglich in eine andere Tabelle verschieben [Dadurch werden die erforderlichen übrigen Routen oder die Ablehnung des /24 nicht automatisch erstellt.] / D=Die Propagierung von 10.40.0.0/16 beenden [Die Konnektivität zu den anderen Subnetzen des Standorts würde ebenfalls entfernt.]
- correct: B
- learning.reason: Das spezifischere /24 wird ausgewählt, und nur dieses Ziel wird verworfen.
- learning.concept: Auch wenn eine propagierte Route mit einer Blackhole-Route konkurriert, muss zuerst die Längste-Präfix-Übereinstimmung geprüft werden.
### es
- title: Excluir una red aislada de una ruta agregada amplia
- prompt: La tabla de enrutamiento compartida del TGW tiene una ruta propagada hacia el sitio para 10.40.0.0/16. Se debe impedir que solo el tráfico destinado a 10.40.8.0/24 se reenvíe a cualquier conexión, manteniendo los demás destinos del sitio. No existe otra ruta hacia el /24.
- choices: A=Crear una ruta blackhole para 10.0.0.0/8 [La ruta /16, más específica, permanece, por lo que no se puede bloquear el /24.] / B=Crear en la tabla compartida una ruta blackhole para 10.40.8.0/24 [Se selecciona el /24, que es más específico, y solo se descarta ese destino.] / C=Mover únicamente la conexión a otra tabla [Esto no crea automáticamente las rutas restantes necesarias ni el rechazo del /24.] / D=Detener la propagación de 10.40.0.0/16 [También se eliminaría la conectividad con las demás subredes del sitio.]
- correct: B
- learning.reason: Se selecciona el /24, que es más específico, y solo se descarta ese destino.
- learning.concept: Aunque una ruta propagada compita con una ruta blackhole, primero se debe comprobar la coincidencia del prefijo más largo.
### fr
- title: Exclure un réseau isolé d’une route agrégée large
- prompt: La table de routage partagée du TGW contient, par propagation, une route vers le site pour 10.40.0.0/16. Il faut empêcher uniquement le trafic destiné à 10.40.8.0/24 d’être transféré vers une quelconque connexion, tout en conservant les autres destinations du site. Il n’existe aucune autre route vers le /24.
- choices: A=Créer une route blackhole pour 10.0.0.0/8 [La route /16, plus spécifique, reste présente ; le /24 ne peut donc pas être bloqué.] / B=Créer dans la table partagée une route blackhole pour 10.40.8.0/24 [Le /24, plus spécifique, est sélectionné et seule cette destination est supprimée.] / C=Déplacer uniquement l’attachement vers une autre table [Cela ne crée pas automatiquement les routes restantes nécessaires et ne refuse pas automatiquement le /24.] / D=Arrêter la propagation de 10.40.0.0/16 [La connectivité vers les autres sous-réseaux du site serait également supprimée.]
- correct: B
- learning.reason: Le /24, plus spécifique, est sélectionné et seule cette destination est supprimée.
- learning.concept: Même lorsqu’une route propagée entre en concurrence avec une route blackhole, il faut d’abord vérifier la correspondance du préfixe le plus long.
### it
- title: Escludere una rete isolata da una route aggregata ampia
- prompt: La tabella di routing condivisa del TGW contiene, tramite propagazione, una route verso il sito per 10.40.0.0/16. È necessario impedire che solo il traffico destinato a 10.40.8.0/24 venga inoltrato a qualsiasi connessione, mantenendo le altre destinazioni del sito. Non esiste un'altra route per il /24.
- choices: A=Creare una route blackhole per 10.0.0.0/8 [La route /16, più specifica, rimane presente, quindi il /24 non può essere bloccato.] / B=Creare nella tabella condivisa una route blackhole per 10.40.8.0/24 [Viene selezionato il /24, più specifico, e viene scartata solo questa destinazione.] / C=Spostare semplicemente la connessione in un'altra tabella [Questo non crea automaticamente le route rimanenti necessarie né il rifiuto del /24.] / D=Arrestare la propagazione di 10.40.0.0/16 [Verrebbe rimossa anche la connettività alle altre sottoreti del sito.]
- correct: B
- learning.reason: Viene selezionato il /24, più specifico, e viene scartata solo questa destinazione.
- learning.concept: Anche quando una route propagata entra in conflitto con una route blackhole, è necessario verificare prima la corrispondenza del prefisso più lungo.
### ko
- title: 광범위한 집계 경로에서 격리 네트워크 제외
- prompt: TGW 공유 라우팅 테이블에 사이트로 연결되는 10.40.0.0/16 경로가 전파되어 있다. 10.40.8.0/24로 향하는 트래픽만 어떤 연결에도 전달되지 않도록 하면서 다른 사이트 대상은 유지해야 한다. 해당 /24로 가는 다른 경로는 없다.
- choices: A=10.0.0.0/8에 대한 블랙홀 경로를 생성한다 [더 구체적인 /16 경로가 남아 있으므로 /24를 차단할 수 없다.] / B=공유 테이블에 10.40.8.0/24의 블랙홀 경로를 생성한다 [더 구체적인 /24가 선택되고 해당 대상만 폐기된다.] / C=연결을 다른 테이블로 이동하기만 한다 [필요한 나머지 경로나 /24 거부가 자동으로 생성되지 않는다.] / D=10.40.0.0/16의 전파를 중지한다 [다른 사이트 서브넷으로의 연결도 사라진다.]
- correct: B
- learning.reason: 더 구체적인 /24가 선택되고 해당 대상만 폐기된다.
- learning.concept: 전파된 경로와 블랙홀 경로가 경쟁할 때도 먼저 최장 접두사 일치를 확인한다.
### pt
- title: Excluir uma rede isolada de uma rota agregada ampla
- prompt: A tabela de rotas compartilhada do TGW recebeu por propagação uma rota para o site destinada a 10.40.0.0/16. É necessário impedir que somente o tráfego destinado a 10.40.8.0/24 seja encaminhado a qualquer conexão, mantendo os demais destinos do site. Não há outra rota para o /24.
- choices: A=Criar uma rota blackhole para 10.0.0.0/8 [A rota /16 mais específica continua existindo, portanto o /24 não será bloqueado.] / B=Criar uma rota blackhole para 10.40.8.0/24 na tabela compartilhada [O /24 mais específico será selecionado, e somente esse destino será descartado.] / C=Apenas mover a conexão para outra tabela [Isso não cria automaticamente as rotas restantes necessárias nem a rejeição do /24.] / D=Interromper a propagação de 10.40.0.0/16 [A conectividade com as outras sub-redes do site também será removida.]
- correct: B
- learning.reason: O /24 mais específico será selecionado, e somente esse destino será descartado.
- learning.concept: Mesmo quando uma rota propagada concorre com uma rota blackhole, verifique primeiro a correspondência do prefixo mais longo.
### zh-CN
- title: 从宽泛的聚合路由中排除隔离网络
- prompt: TGW 的共享路由表中已传播到站点的 10.40.0.0/16 路由。必须阻止仅发往 10.40.8.0/24 的流量转发到任何附件，同时保留发往其他站点目标的流量。不存在通往该 /24 的其他路由。
- choices: A=为 10.0.0.0/8 创建黑洞路由 [更具体的 /16 路由仍然存在，因此无法阻止该 /24。] / B=在共享路由表中为 10.40.8.0/24 创建黑洞路由 [会选择更具体的 /24，并仅丢弃发往该目标的流量。] / C=只将附件移到其他路由表 [这不会自动创建所需的其余路由，也不会自动拒绝该 /24。] / D=停止传播 10.40.0.0/16 [与其他站点子网的连接也会被删除。]
- correct: B
- learning.reason: 会选择更具体的 /24，并仅丢弃发往该目标的流量。
- learning.concept: 传播路由与黑洞路由发生竞争时，也应先检查最长前缀匹配。
### zh-TW
- title: 從廣泛的彙總路由排除隔離網路
- prompt: TGW 的共用路由表中已傳播通往站點的 10.40.0.0/16 路由。必須阻止只有目的地為 10.40.8.0/24 的流量轉送到任何連接；其他站點目的地則必須保留。沒有通往該 /24 的其他路由。
- choices: A=為 10.0.0.0/8 建立黑洞路由 [較具體的 /16 路由仍然存在，因此無法封鎖該 /24。] / B=在共用路由表中為 10.40.8.0/24 建立黑洞路由 [會選取較具體的 /24，並只丟棄該目的地的流量。] / C=只將連接移至其他路由表 [這不會自動建立所需的其餘路由，也不會自動拒絕該 /24。] / D=停止 10.40.0.0/16 的傳播 [與其他站點子網路的連線也會消失。]
- correct: B
- learning.reason: 會選取較具體的 /24，並只丟棄該目的地的流量。
- learning.concept: 即使傳播路由與黑洞路由互相競爭，也應先確認最長前置詞比對。

## Semantic and primary-source assessment

All 10 IDs were read in all 10 locales. The exact locale records above preserve the scenario boundary, answer IDs, and learning meaning; structural checks also found no missing fields, revision drift, or answer drift.

| ID | 判定 | 直接事実・一次資料 | 条件適用推論 |
|---|---|---|---|
| ans-c01-practice-01@2 | PASS | Route 53 Resolver [inbound endpoints](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-forwarding-inbound-queries.html) receive DNS queries from on-premises networks for VPC private hosted zones. | D is the stated on-premises-to-VPC direction; endpoint SG/routing checks are operational follow-up. |
| ans-c01-practice-02@2 | PASS | [Transit Gateway route tables](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html) use associations to select a table and propagations/static routes to populate it. | B applies that direct mechanism to deny direct prod/dev propagation while retaining shared services. |
| ans-c01-practice-03@2 | PASS | [AWS Site-to-Site VPN](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPN_CloudHub.html) supports dynamic routing/BGP and route changes when connectivity changes. | A applies BGP advertisement/withdrawal to fail over without changing application DNS. |
| ans-c01-practice-04@2 | PASS | [Transit Gateway appliance mode](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html) preserves AZ affinity for a flow through a stateful appliance VPC attachment. | D is the explicit inspection-VPC condition; symmetric route-table design remains an operational check. |
| ans-c01-practice-05@2 | PASS | [AWS PrivateLink concepts](https://docs.aws.amazon.com/vpc/latest/privatelink/concepts.html) expose a service through endpoint interfaces without routing the consumer VPC to the provider VPC; PrivateLink supports overlapping CIDRs. | B applies service-only exposure to the stated single TCP NLB service. |
| ans-c01-practice-06@2 | PASS | [Amazon S3 interface endpoints](https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html) provide private ENIs; gateway endpoints are not reachable from on-premises through a VPN in the stated transitive path. | C applies the private-ENI path; DNS, route, and 443 controls are operational checks. |
| ans-c01-practice-07@1 | PASS | [TGW route evaluation](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html) and [Direct Connect routing](https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html) define propagated route selection and BGP withdrawal behavior. | C applies equal-prefix propagation and withdrawal; avoiding a static override is the explicit condition. |
| ans-c01-practice-08@1 | PASS | [AWS Direct Connect BGP](https://docs.aws.amazon.com/directconnect/latest/UserGuide/routing-and-bgp.html) documents BGP path attributes such as AS_PATH; [Site-to-Site VPN routing](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPN_CloudHub.html) documents dynamic route exchange. | B controls the on-premises outbound choice with Local Preference and E makes the AWS return path prefer the primary by making standby less attractive. |
| ans-c01-practice-09@1 | PASS | [Route 53 Resolver forwarding rules](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-rules-managing.html) associate outbound rules with VPCs and forward selected domains to target IPs. | A applies domain-specific forwarding while leaving other VPC resolution unchanged. |
| ans-c01-practice-10@1 | PASS | [TGW route tables](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html) support static blackhole routes and route selection uses longest-prefix matching. | B applies /24 specificity over the propagated /16 while preserving other destinations. |

## Overall

Reviewed: 10, partial: 0. No locale meaning reversal, answer-ID drift, or field omission found. Scenario application is explicitly separated from AWS facts; no partial is assigned merely because the exact scenario is not phrased verbatim in a single document. Scratch only; no tracked files, ledger, or教材 changed.
