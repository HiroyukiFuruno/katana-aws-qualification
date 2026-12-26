# CLF-C02 mock independent self-audit: next 10

- reviewer: `/root/plans_audit` (self-audit; independent of the earlier CLF ledgers)
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch: `release/clf-dva-audit-20261216`
- HEAD: `70302253559efd1d770e7e17b9901f72a20c35ea`
- source: `public/courses/clf-c02/mock-2026-11.json`; translations are the nine current locale files under `public/translations/*/courses/clf-c02/mock-2026-11.json`.
- selection: first ten mock IDs not present in the existing CLF review documents; `questions.json` was treated as a different bank and was not mixed in.
- all ten IDs are revision 1. Every locale was read for prompt, every choice text/explanation, correct answer, and learning.reason/concept.

2026年12月26日更新。以下の配信ファイル・各設問のハッシュは校正後の現行版を示す。設問ID・版・正答・選択肢本文の一致を照合した。以前の監査原本とハッシュは同名の台帳と圧縮保存した原稿に残した。

## Current asset SHA-256

| locale | SHA-256 |
|---|---|
| ja | `6d5a6578954d682e4d83795184a5660015208fafe8cf9955d80ba3e89e1bb723` |
| en | `9cb765d5f26b595ef477cb1721b83f6e485eacbdbd4848fac88a64f2815c880a` |
| de | `be0cbf2b172011ce3a34d41e1de8ed4a0709f6fe3f55704607beb695acb60ac1` |
| es | `abe9fa7c487243ee6f2190d87a72391083ffcaaf4c4614e96140a1587cc59129` |
| fr | `fce656a471f818ac15df77833e6f38c527c2c7fa51c943305c884a43c11966bc` |
| it | `71af8ea717bed679eef77b934cc60e1a98ae0e20f2667bba02af6b4c4b7a1370` |
| ko | `0b0907e6e827f3bcac5669ff24918c144681c7229e49bf41d7ef358683e61974` |
| pt | `8b1e3d393b6fb20086e75e39120c064fea579260c7bf92ffa1ab15c9ee313077` |
| zh-CN | `9192144897642c67d79aad66214178dbe37908622cfcc5ec3b7fd853fbc5d179` |
| zh-TW | `56d4ed877d2139c854d99f026e4729b148c08a40b79ecede1b899d81003da997` |

## ID-by-ID result

The question digest below is SHA-256 of the current locale question object after JSON serialization. It binds the exact prompt, choices, explanations, answer, and learning fields. Ten digests are listed per ID in locale order `ja/en/de/es/fr/it/ko/pt/zh-CN/zh-TW`.

### `clf-c02-concept01-007` — correct C,E — PASS

Boundary read in all ten locales: data-residency requirement and service availability are the two mandatory filters; IAM-password limits and CloudFront proximity are not substitutes. The translations preserve the distinction between required constraints and optional latency/cost considerations. AWS direct fact: Region selection considers available services and regulatory/data-residency requirements. Source: https://docs.aws.amazon.com/whitepapers/latest/establishing-your-cloud-foundation-on-aws/get-started-cloud-services.html

Question SHA: `ja:0169217207cbd51b3e1007b568322baa61d5ddeae41c566118a9e9d14fad971c en:df938e3e27a05b6989a1827f5481b873d5ef5c1a57b20e2cc8f546eb6414eb4c de:dde88057275b9af50cfcf4c1656055d4946320091c24a273076e1c2403065c40 es:721850d34cd2795e763aa17a89ed58b6c774b76ad7ca2dafb7a78b36cdcd9537 fr:e048b6dfe54bf919b0e42dd9381db91ba688bad97331a957d29c7983c6a3f709 it:58b1a08806a65feeeabb30a793600f4f81999ff2ff4cc19fc888ce9b571ec905 ko:05c4f50965424e296e1a86560da70760ad47ef8a8d7399abeab6374c464978ec pt:ca5ac0bb2c9ab4a37e939da0af7bfb2b040fa75bd580790a2160fa0beef1422b zh-CN:fdd3fbbd17f4d8d8e9682bed67b6fe3184ac3525452117b2da2dac2d54eaeec1 zh-TW:28adda3eb7a153fa4f57c6fd1983b2ee603e28f7032cd5c59b226fd1d2b12f75`

### `clf-c02-concept01-008` — correct C — PASS

All locales preserve the RPO (recoverable data point/acceptable data loss) versus RTO (service resume time) boundary: 15 minutes is RPO and two hours is RTO. AWS direct fact: AWS defines RTO and RPO as separate recovery objectives. Source: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html

Question SHA: `ja:123d85ccc6ec2f0718b941ac714fe8e47c85bfaf3a26fde3af99d7312052c242 en:8898007e2b94c2f27d940a006ac71fe5587ee02d2bd18db15c9e5b8288b201c1 de:cf5d5242dae1d7f8e72176d93661d56cdb9b88f561b52104998606fd7383c48c es:d97f4fc307e50f21ed544fb74d4bd070e592f4057de534426a2693053e859388 fr:730f9ce7347c7eddc0d26cfd1de238121163e43884546ece525e1b05b73b21ee it:0c2ceadcf66df15a6f729d558fc50204dd07bab781996d2bc80c9c0e80280ed9 ko:cfdb2e265724f9848527d26b43affb0b8ad0f2bfd916bdcde7949227e5262f27 pt:1c4e479421af76f19f0f7ea50eafe2cbb6fb6ecfb71089ad06495522430ee7e1 zh-CN:9ffa0ae6a4a1ab984307d10ffc4d271862f3311d37d23fb7ccd02cec8a1b3367 zh-TW:7c05c4810ba5abb90200373c33e5162805c12334cec8b211c6ccd361f7c67749`

### `clf-c02-concept01-009` — correct B — PASS

All locales preserve the retention boundary: retain required business records, apply lifecycle deletion only to disposable temporary files; permanent duplication and short deletion of required records are wrong. AWS direct fact: remove unneeded/redundant data and automate deletion with lifecycle policies. Source: https://docs.aws.amazon.com/wellarchitected/latest/sustainability-pillar/sus_sus_data_a6.html

Question SHA: `ja:274584c3e8929ad706d6196a532de1f608ab8ddff6db0444872cbc8b43701926 en:762ff1e86b990ce307814197a5d65d556c757c101425613d4e43e72ae9a0b3de de:52af2ff63d0296db2f98ff3b34d2b9c179e27897c602bc97cf4bbe7f50c34341 es:7fe6ef808986d9f63479db22156a995da5fa4603fa5eb05474b26fd3d7d6943a fr:6f7abdf586551f175e4e11ebbfc537c80a54564b9037f5e708612d1e511eb37f it:5cf2296f1e98e946046a887e5c0412cc0924dd1c0be7a7590f888412df2077ef ko:44a07dc600510e5670e04548e207c9a8c4de7d6b8811f13dd19233b852382e31 pt:adb9f0ecc537ba8b7957f3584e17ae69bdf11aace44acccf518e40b8c6238ea1 zh-CN:d91f19bd7092c04259b66a511c4f29d14c47ed589a4d848bc23f5f4a52bafe53 zh-TW:f75dd5343d213d58e0a325ba2ccd579500dd909aeebc73156173e9457c2bf174`

### `clf-c02-concept01-010` — correct D — PASS

All locales preserve the evidence boundary: successful backup jobs do not prove recoverability; isolated restore, data/application validation, and elapsed-time measurement do. AWS direct fact: periodic recovery tests validate usable data and RTO/RPO. Source: https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html

Question SHA: `ja:7db73d573d1ca64e7f50395af91af75975962bb3917e40c5c6f651ecb4c3033e en:e5680b72c4f19898beec54351a18248d41b4df755b016775d11e3bf7871c7174 de:a6f7019b088a68aacb525f1378bb2acb1e242d3035f4ec8a664ba7c0250970e7 es:163815579ba8d507b089cce903df798de1716ff8ac249146465a6f34f5079a88 fr:c7a0b7780e4944d9ee2ff01874997cd3be78317243e09b093580fd813f56d537 it:997c55f1ce1452d71b624b2aecb315f02c2bdf986fe5b39b5394889c26935d54 ko:af33e98f9fcec0f8d0f4118a8a2acc9c9d7c73e4f722b0e0ed321c640d1d2911 pt:84866c252f77bd6b4e7c0bc0f5ec748ea2bf9fdc7253d4fb6bfa8f5bf359c65b zh-CN:b28980095b4191543683a42a485900f1565732912daab9866de0f0145181ebf1 zh-TW:d95e0c527fd8e83d09588448935c9275f6296d241b249f9ceda6aa0fed895845`

### `clf-c02-concept01-011` — correct A — PASS

All locales preserve agility versus elasticity: shortening provisioning/experimentation time is agility; demand-based capacity change is elasticity. AWS direct fact: new resources can be available in minutes instead of weeks and this increases agility. Source: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html

Question SHA: `ja:f3a9103404fddd0c89faf6196953668455b41d6c9e872750e9a8a14abfe5112e en:c66118750e6cd7287ca22ab4f6e952fe9feac29b25901ffaf0d25050ab98eed4 de:724ce9513a75cf65be669efe01437f66d8ab034737f80f4e493619281a69d4df es:843f10561476adaef27dac68e77d3a817de7c7c5c4248f397e3205d7ea4eed35 fr:5ef8f97951195e91617a95fcf775f09e01085d8bc17af20f8867b1563d7137ab it:0c5e757600a357e7fe68f41cec56f440489a61b09bbad5776ddeb39f35c0659c ko:5efa04ab7de0162a6021671b56573269bba4b9c2bb8005e8e836a38df56ec5ac pt:9a9a72fd6a81cd42c4b92cdfc71556ced89f80eaab9d509bde15df258204a489 zh-CN:60a2179958a75b92255a97b63e2984e0ed1c07b4b262ff9be253d2d404d337f5 zh-TW:9e40742106875fdd4c75f82a8be7ef067e556a0a1c67ab2c24995017d834fcdf`

### `clf-c02-concept01-012` — correct C — PASS

All locales preserve AWS CAF phase boundaries: Envision/Align are prior work, Launch is a production pilot demonstrating value, Scale expands a successful pilot. AWS direct fact: AWS explicitly defines these four phases and Launch as production pilots. Source: https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/your-cloud-transformation-journey.html

Question SHA: `ja:a906631a0b4205f7e87b2cb743f54ba7cb5aa8e8269b4912d884a12f56f67379 en:f6b4e9ff02067c86d36fc5240e5cb55a82cf57040a401ae1d3f26deec4971c12 de:092c213d90307748a403d41ac4a729ba8ea9e453163da85ddb4bbf1dc6ae9011 es:b93da09c8e2b89f598da0a67c244c56e66a6c884d2b5e35974cd9596be3766ed fr:345c50e4dc7e6bd4635b9e7e7e4ce0afde197f9c9cd0539ea942305d5cfd024d it:c8e7b634c768d4e6321a54c9882058659044cc92c84e3d430e8c5ce61350e36a ko:d46bc70f2e62e044d09e34a86dbee24212c06cd945162fb45be4520cc0c35e31 pt:5ec2e94060886373aeade0940e24c69b80fd34c0b1352564a251e242229f861c zh-CN:024b3cf38e1a40aedf2707eabffe8a2d497c9a3214fa6dd1763f6f9454f864f4 zh-TW:94117505f3129c61db14914b4daefe3a74002d730766c8807914924f8e3acab8`

### `clf-c02-concept01-agent-001` — correct C — PASS

All locales preserve the operational-excellence boundary: small reversible changes, automation, and learning from events belong to Operational Excellence, not performance, cost, or sustainability. AWS direct fact: the pillar covers preparing, operating, evolving, and continuous improvement. Source: https://docs.aws.amazon.com/wellarchitected/latest/framework/operational-excellence.html

Question SHA: `ja:224d224d1c7a0d6ef620bfdd1f2df260e57276209fe38a0dc8fc2ae3bace78b3 en:5ad1a2057815a947cc67d4d15ece67fb07b447b6b1b7d6e2bbda30b9a019f1d5 de:9d8f10ed87cb6258911569e7b83ac43b4bbd8062c09be16fd2e457ba92ec9b9b es:3d237a4466590a03c4962186703ae08067755b990c5e077ef2d05187289f8b98 fr:06212102280cc43f3d5c8a454e541f95753cd47f336b03f4ab8260f6a569577e it:f260e0c4b7086266e098c3da9fcf46f68bac38e3c7d3be3cc815c7d1c3f4d1b2 ko:6ec268c2c1df5e07fde46ef40d53b4f5c4ae60962d109e9b9985a300c52677cf pt:e757dd5105512854908e0568a060879142fb917726e664e62bf43dee202121d4 zh-CN:1361a0d31eb5335bff0e70a0f8128e056bdec60d7afc013752a31550991bef41 zh-TW:b74df774578a14c594bab691f9cdb796d21e2b08dfd556b70bad07c350f8e6fa`

### `clf-c02-concept01-agent-002` — correct B — PASS

All locales preserve the People perspective boundary: employee roles, skills, training, and organizational collaboration are People; Platform is cloud foundation. AWS direct fact: the People perspective covers culture, structure, leadership, workforce, roles, skills, and training. Source: https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/people-perspective.html

Question SHA: `ja:2c3243bf426f6649745245fd356004283ebaa53e8671c0e64d7733cb0a4b2197 en:6add34227dcc14f0e5afb8cd790bfb447f84bb15ae3c322702d237c089db1e8d de:257e5337f2498ea3977e4f3240c727deb4d02b51b0ad0aa6f24fb020435b7866 es:82161a8d27e10d159817be8b531091b0ba9e2b02dddaa5b0a5ea77d54b581ff5 fr:7eb3d2bf95bed7cb1bc61a90de94d77d6a6760a184a9545015c06a26894f62ac it:b13ee98fe38e2f59761e137aa296e3f7a9e02d44fee47f2dbb583cbc4dc474be ko:c3042d2d381cf7f43791fbafe86dac5950a2cda28192f7955c6206da8afa896d pt:addc678c9be27f741ee32056e89010bb5db7f5f0b88def92385a329fdb7e3f9b zh-CN:41a9b553ff11a302ae7fb38427f0bc3f2e7a4ed8ba47730e9f7b2cc15f5f2b8e zh-TW:abca1015820932f93085b6988b96dccaf6c744b08c4a06c79a5b9ba9dea77f66`

### `clf-c02-concept01-agent-003` — correct D — PASS

All locales preserve economies of scale versus fixed capital expenditure and vertical scaling: aggregated provider demand lowers unit cost. AWS direct fact: aggregation across many customers produces lower variable cost. Source: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html

Question SHA: `ja:6b033e7011dd243d4f5a8056bcc02c522a015a4dd7995efd3d7faf3ba0d2a18f en:62f456225778f9d0b27ab0f11e6ba3c1b04ef1424ff9c96b5c4162c528a2b692 de:450560db1446d72054b88a6e3bac4c4c03110c72ad88fddbb19c4e5ec1f25129 es:966b2e02bece87eb3fd42b1b14225ba9baa74a91138c5725ac4ad3f6f2cd6574 fr:210a6bf934751ed36353565c2193d36dc203eef67400548b85675a751a8ec3f7 it:dde95b1ddab95aba7efbbaf917bb5e72f7f7a41c5f3106fc3b54b6ebd2f3fd38 ko:6af0eacfb71743b9cc26bb5789af67fe183b0bcc7943439b7cf65afad110c759 pt:c88b4cb6a8eff8b1bf3fcc3e9a7992d966b188272be2e98d589852222ac34193 zh-CN:3fd59a9f7f252c13450871e06accda6fdfc04c3f294939150707337f7aa9d2bf zh-TW:07eb37fac58f25ec04506f7b3f4e64a395ee71459e57fbc45aa833dc6c463317`

### `clf-c02-sec01-001` — correct B — PASS

All locales preserve KMS versus Secrets Manager/ACM/Artifact: KMS creates and controls encryption keys and key policies; secrets storage and TLS certificate issuance are different responsibilities. AWS direct fact: KMS creates/controls keys and key policies restrict key access. Source: https://docs.aws.amazon.com/kms/latest/developerguide/overview.html

Question SHA: `ja:e7fd778bb10cff893d86e095ab372b1d4612c4ec5ba2240fe05767b62b8b0982 en:3aadaead14e53fedc77d697cb9019b2055e50906d9f75dfb41d302cfbd2cf315 de:fa34ae9be87b8864a7b3c5249eaa3fc1d20f58d67c7330cd52889316a1341a9a es:26e692c7a6ce9d085cac8d02f4e9293942d3378e1d2162b8e618fe29b403ffc8 fr:95dab2e57e1e04d0713544502d3b50c0f0e409862bcf0593ed17281037f1a582 it:cc21fc3c492a1b77cac0878fb68436c8e0a91f920e49dd8d4d02592f2726c5a0 ko:d8d088fdc456cd939b349e39519dc8e56cf453f85caa3e573c88183faad098d1 pt:605a13403197acea71cba0782f7cddbedd3226bca0e454e38107b551b204c80c zh-CN:80c75dc6ac34edf9e8a2e5a973f2703dcc4cad12a4723714bc3832bc2a6ce332 zh-TW:e75edc4105d12a3f2b9b9d0df970ae5e3f7493027d7bf4665ffe65ea999ef9f8`

## Conclusion

All 10 selected IDs × 10 locales (100 question objects) were read and bound to current SHA values. No prompt, answer, choice/explanation, or learning meaning reversal was found. No content edit is proposed. The direct AWS facts and scenario applications are separated above; the latter are the stated question conditions applied to the documented facts.
