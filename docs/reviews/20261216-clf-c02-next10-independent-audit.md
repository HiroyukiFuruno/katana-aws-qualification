# CLF-C02 mock independent self-audit: next 10

- reviewer: `/root/plans_audit` (self-audit; independent of the earlier CLF ledgers)
- repository: `/Users/hiroyuki_furuno/works/private/katana-aws-qualification/output/kaq-issues-20261215`
- branch: `release/clf-dva-audit-20261216`
- HEAD: `70302253559efd1d770e7e17b9901f72a20c35ea`
- source: `public/courses/clf-c02/mock-2026-11.json`; translations are the nine current locale files under `public/translations/*/courses/clf-c02/mock-2026-11.json`.
- selection: first ten mock IDs not present in the existing CLF review documents; `questions.json` was treated as a different bank and was not mixed in.
- all ten IDs are revision 1. Every locale was read for prompt, every choice text/explanation, correct answer, and learning.reason/concept.

## Current asset SHA-256

| locale | SHA-256 |
|---|---|
| ja | `ca7fb7453eb3a79a42788690adfdfc0bf020791c22c783cdb533e2dc5d6ec6f8` |
| en | `9148f831b5106c15d3efa04f1bc3b89e231e2b4bfe9bae4d19e5a66184512e1e` |
| de | `4af5ecd193f67ae851cfcfcded11c9d024f3417f15997538c73bdddb24b237bb` |
| es | `ac216aa3095a8e125bfe405b16d78beff96aedbb7d6c7fbf6c75f87fdf008ce1` |
| fr | `bf97204b98d11cf33a847030133e900e0bdcf9ea86ba43cc914c37a07400a07d` |
| it | `c2f928d86d176254e0b0ee090e38afc539279cc0308db6b1fdbe69e529c6aa03` |
| ko | `a534f12462fc533bf5211860530be316b5acc2ef60b9cb3bd266177dfe8f3d85` |
| pt | `9f850b5cd2d337ca3b8da7fd6224761a236fa6540e31135a273b0de4dfb61b3c` |
| zh-CN | `3759eeb0660b88258421edb8fb1a0e21e832794af8c7d0a12999cc8c83ab71f1` |
| zh-TW | `16b629f0ae8637ad4790b8e7603432513960ac65a43b7f7955fb51e0ac46c3d9` |

## ID-by-ID result

The question digest below is SHA-256 of the current locale question object after JSON serialization. It binds the exact prompt, choices, explanations, answer, and learning fields. Ten digests are listed per ID in locale order `ja/en/de/es/fr/it/ko/pt/zh-CN/zh-TW`.

### `clf-c02-concept01-007` — correct C,E — PASS

Boundary read in all ten locales: data-residency requirement and service availability are the two mandatory filters; IAM-password limits and CloudFront proximity are not substitutes. The translations preserve the distinction between required constraints and optional latency/cost considerations. AWS direct fact: Region selection considers available services and regulatory/data-residency requirements. Source: https://docs.aws.amazon.com/whitepapers/latest/establishing-your-cloud-foundation-on-aws/get-started-cloud-services.html

Question SHA: `ja:f95fb3791de76a1b9bad2e5b0b87871d00146c67031b01280bbffcb8872c4c50 en:df938e3e27a05b6989a1827f5481b873d5ef5c1a57b20e2cc8f546eb6414eb4c de:dde88057275b9af50cfcf4c1656055d4946320091c24a273076e1c2403065c40 es:721850d34cd2795e763aa17a89ed58b6c774b76ad7ca2dafb7a78b36cdcd9537 fr:e048b6dfe54bf919b0e42dd9381db91ba688bad97331a957d29c7983c6a3f709 it:58b1a08806a65feeeabb30a793600f4f81999ff2ff4cc19fc888ce9b571ec905 ko:05c4f50965424e296e1a86560da70760ad47ef8a8d7399abeab6374c464978ec pt:ca5ac0bb2c9ab4a37e939da0af7bfb2b040fa75bd580790a2160fa0beef1422b zh-CN:fdd3fbbd17f4d8d8e9682bed67b6fe3184ac3525452117b2da2dac2d54eaeec1 zh-TW:28adda3eb7a153fa4f57c6fd1983b2ee603e28f7032cd5c59b226fd1d2b12f75`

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

Question SHA: `ja:af634a5231827cb54b9d093aeed7297b85326f7b5ffb36b4edf3655648aacca7 en:798fe94e270627c39d4ac35b90f916dba45988f15bcfba028d8cbedd931aa25f de:bd952c9c07e8601bab843798ba59aea1ab64f2ec293f6da44b91a15e984b14a5 es:8a1d8991a113fc9325ce66b0052171250e6ccb853a14fb7ebe9b113227914981 fr:aa5e0473c7d96e4dd3de1026f3d24bcd60ca54c1a1c1f5f1ca5cc9626f4837b9 it:28936a1614437d5caf86a0d17f29a68245532be702dd128686108d020680a232 ko:b6d30f86a082de0a6f5ee6f5d4c5ddc647f8b2518a872965bd85fbdc6175730c pt:837c9169d22e25a4768b03ed5d1b605134d4cfa9db77aa51683a905090ae1d95 zh-CN:099f81aa1451311040e202155ace3110b4a3cd0d9d9723182050a13d0060d000 zh-TW:71ae379a112d8d945bc8fb377ee65aa3389fe57019096cc8b11ccf4dd19571ad`

### `clf-c02-concept01-agent-002` — correct B — PASS

All locales preserve the People perspective boundary: employee roles, skills, training, and organizational collaboration are People; Platform is cloud foundation. AWS direct fact: the People perspective covers culture, structure, leadership, workforce, roles, skills, and training. Source: https://docs.aws.amazon.com/whitepapers/latest/overview-aws-cloud-adoption-framework/people-perspective.html

Question SHA: `ja:0bae979840addafd33ebc2c205b6b1f63dc9a972a8431f968e5f085f22702562 en:d8d957e5ff3bdf271b53fdecee39fc57ada449cfddcbb2944994968d8660651b de:27f65f44193b23c1430ee9b49af5b149d1f51276ee3750cad761a2437dc527a7 es:bfd2b93d27ab43332f40b250e29e5a8cd79803edc36719b3843b8e382517de99 fr:8d39ae8052eaafeea61d1856bdde5b41843ded63104591c63ac847a548553ab2 it:a0300f60a3241e8ba54a826d2257e33619ebe2c1ad6838dd0cfd6e8b97e929b5 ko:09f7821766c4b5f9ba9fce75259ef7b759b43712cff3d14620a632a323edb079 pt:6629335c399da747c14a916cc14dcbeb89d0c441e72404b4c5f2b14954188a52 zh-CN:1f2685f4cbed3a4f87a18c403de484a5919e967417fbeb71b260121b5662b917 zh-TW:2f3c366ce9899237fd2a984f5872c36e6a4d57d2e6604069e2d6c50ebcbb561c`

### `clf-c02-concept01-agent-003` — correct D — PASS

All locales preserve economies of scale versus fixed capital expenditure and vertical scaling: aggregated provider demand lowers unit cost. AWS direct fact: aggregation across many customers produces lower variable cost. Source: https://docs.aws.amazon.com/whitepapers/latest/aws-overview/six-advantages-of-cloud-computing.html

Question SHA: `ja:122a50a77901862367238675b83cfc05c0fac12d454ce085367e4fc6f6249cf0 en:f18fd8b3a71a4d6ef1d6c9aa96bdcba8a0888a2628f1a5892e527cecb72b6e56 de:0ea6ee66789b01f553099907f015a9ea1643609fda3240183ee86071938b6eb0 es:fdeaf551316f512fd62c7077ec856396570c3bccf8966897e0070c85ef71d460 fr:796153bea447b39cbc62e1b9f92d80d02b3d390c9565e26ebe969b646701069c it:fe45a9a71af145a2e7a4aee746c8f049a2e59f0161ad3dc648d17a29a77cc4be ko:9be1b2d733f47f997c74b38cf21a448414370a2dd9125a35957979724e02b8be pt:7194e07a75cea76c35d3e8b167ff4ec6451e2c0b0bb55494986ac78a8e38cb54 zh-CN:11136d283ee256e03e62de5525b7206223559c54dcac8b1fc8ae7b5ed6e33a8e zh-TW:f50345491977bf663aea1c45340081b10260ebf55cf869b5dddd844d88ed7d21`

### `clf-c02-sec01-001` — correct B — PASS

All locales preserve KMS versus Secrets Manager/ACM/Artifact: KMS creates and controls encryption keys and key policies; secrets storage and TLS certificate issuance are different responsibilities. AWS direct fact: KMS creates/controls keys and key policies restrict key access. Source: https://docs.aws.amazon.com/kms/latest/developerguide/overview.html

Question SHA: `ja:e7fd778bb10cff893d86e095ab372b1d4612c4ec5ba2240fe05767b62b8b0982 en:3aadaead14e53fedc77d697cb9019b2055e50906d9f75dfb41d302cfbd2cf315 de:fa34ae9be87b8864a7b3c5249eaa3fc1d20f58d67c7330cd52889316a1341a9a es:26e692c7a6ce9d085cac8d02f4e9293942d3378e1d2162b8e618fe29b403ffc8 fr:95dab2e57e1e04d0713544502d3b50c0f0e409862bcf0593ed17281037f1a582 it:cc21fc3c492a1b77cac0878fb68436c8e0a91f920e49dd8d4d02592f2726c5a0 ko:d8d088fdc456cd939b349e39519dc8e56cf453f85caa3e573c88183faad098d1 pt:605a13403197acea71cba0782f7cddbedd3226bca0e454e38107b551b204c80c zh-CN:80c75dc6ac34edf9e8a2e5a973f2703dcc4cad12a4723714bc3832bc2a6ce332 zh-TW:e75edc4105d12a3f2b9b9d0df970ae5e3f7493027d7bf4665ffe65ea999ef9f8`

## Conclusion

All 10 selected IDs × 10 locales (100 question objects) were read and bound to current SHA values. No prompt, answer, choice/explanation, or learning meaning reversal was found. No content edit is proposed. The direct AWS facts and scenario applications are separated above; the latter are the stated question conditions applied to the documented facts.
