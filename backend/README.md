# Nooki backend / T15 local skeleton

Local-only infrastructure starter; no product schema, cloud project, accounts, or production credentials. Node 22+, Git, a running local Docker daemon and a standalone Supabase CLI on PATH are required. Install prerequisites separately; no automatic installs or destructive resets. Use a dedicated local checkout and no remote-linked Supabase config. Do not expose the stack on a public network; verify actual Docker published ports are loopback-only before using test data. The network option is a guard, not a substitute for that verification.

From this directory:

```sh
node --test local.test.mjs
node local.mjs preflight
node local.mjs init
node local.mjs start
node local.mjs test
node local.mjs stop
```

`init` generates the CLI's local config without overwriting an existing one. After first validated local run, commit the reviewed config and record exact CLI/Docker/Node versions and image versions; this starter does not yet pin the full dependency chain. No service-role key or Docker logs with credentials should be committed. The pgTAP test verifies only Postgres and Supabase's auth/storage schemas, not user authorization or media access. Do not link, deploy, push a remote database, or reset another project. Android/Glance integration is out of scope for this backend starter; T15/C34 remains open until actual service start, tests, and environment reproducibility are proven.

## Monorepo engineering boundary — MR-D01 (2026-12-11)

The project owner has adopted one repository with independently maintained engineering units. This branch records the engineering architecture; it is not a new joint product decision or a production release.

| Unit | Responsibility | Proposed release namespace |
| --- | --- | --- |
| frontend/ | Android Kotlin/Compose/Glance, APK and client update lifecycle | app/v0.1.0 |
| backend/ | Supabase/PostgreSQL, authorization, migrations and independent runtime | backend/v0.1.0 |
| contracts/ | Versioned operation semantics, data formats, errors and synthetic fixtures | contract/v1.0.0 |
| website/ (target only) | Product introduction and discussion | website/r1 |

Frontend and backend depend on compatible shared contracts, not each other's private implementation. Contract changes must identify affected consumers, compatibility and tests; provisional product policies stay isolated and replaceable. Each unit owns build/test/version/release; changes must trigger only relevant checks plus affected contract checks. Version namespaces above are conventions, not created tags. No front-end build or backend deployment is triggered by a website edit. GitHub is source management and the planned frontend release channel, not the required backend runtime. Actual update/deploy automation remains deferred to T18/T17.

Existing website paths remain unchanged until a separate migration is needed. The gh-pages publishing branch must receive only intended website assets; do not mirror the entire engineering tree into it. No empty unit directories are created. Keep individual research directories independent. Public GitHub permits source sharing but not access isolation; never commit credentials, signing private keys, real user data, backups or production configuration. Reconsider separate repositories if source confidentiality or independent access controls become necessary. TWINMOD remains the sole project-management framework; this document defines engineering boundaries only.

C34 acceptance remains open: verify a dedicated local Docker context and actual published loopback ports, initialize the local configuration, start the stack, run pgTAP, stop/restart and repeat, record validated tool/image versions and reviewed config, and verify the applicable Android environment. Use synthetic data only. Do not link or deploy remote projects. Node/Git and wrapper tests are not evidence of a running database.
