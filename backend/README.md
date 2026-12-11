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
