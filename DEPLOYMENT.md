# Deploying to OVH

The [GitHub Actions workflow](.github/workflows/deploy.yml) deploys every push
to `master`, including merges from `dev`. To redeploy, open **Actions → Deploy
to OVH → Run workflow** and select `master`. GitHub shows the manual trigger
once the workflow is on the default branch.

## One-time setup

In **Settings → Secrets and variables → Actions**, add these repository secrets.

| Secret | Value |
| --- | --- |
| `SFTP_HOST` | OVH hostname used by your SFTP client, without a username or path |
| `SFTP_USERNAME` | OVH SFTP login |
| `SFTP_PASSWORD` | OVH SFTP password |
| `SFTP_KNOWN_HOSTS` | Verified OpenSSH host key entry for the same hostname and port |

Use the computer where you already connect to OVH. In PowerShell, replace
`YOUR_OVH_HOST` with that hostname to retrieve the saved entry.

```powershell
ssh-keygen -F YOUR_OVH_HOST | Where-Object { $_ -notmatch '^#' }
```

Copy the complete matching key line into `SFTP_KNOWN_HOSTS`. If you use a
custom port, set the Actions **variable** `SFTP_PORT` and use the form
`ssh-keygen -F "[YOUR_OVH_HOST]:2222"` with your actual port. The default is 22.
If the key is missing or changes, verify the fingerprint with OVH before
trusting it. No SSH shell access or personal SSH key is needed.

## What goes live

Commit the workflow, upload script, package files and all sources needed by
the build, including `scripts/copy-page-files.js`, `src/data/pages.json` and
`.htaccess`. Keep credentials out of the repository and the React build.

[The upload script](scripts/deploy.sh) enters `www/` from the SFTP login
directory and checks for `server/vendor/autoload.php`. It uploads the built
JavaScript and CSS, leaving existing icons and media on the server.

The script uploads `countClicks.php` and `missionDay.php` from `src/server/` to
`server/` and publishes `public/index.php` as `index.php` directly from source.
The counter needs write access to `server/countClicks.json`. Daily missions
read the existing `server/dataHistory.json` on OVH. Deployment
never uploads either local copy of `countClicks.json`, deletes remote files,
or replaces Composer dependencies, tokens, records or mission history.

Uploads replace files in place. If a transfer stops midway, check the failed
step and rerun the workflow after resolving the error. Old hashed assets remain
on the server, so monitor the OVH storage quota.
