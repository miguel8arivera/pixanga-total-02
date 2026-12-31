# Pichanga Total: first release guide

Flow: `GitHub (main) -> TeamCity (build + zip) -> Octopus (deploy) -> S3 (private) -> CloudFront (HTTPS)`

The app is a static Vite SPA, so no application server or container is needed.

Status: the build and zip commands were run locally. The AWS, TeamCity and Octopus steps and the agent Dockerfile have **not** been executed yet.

## 0. Before releasing

- Phase 2 (decided): reservations backend and WhatsApp configuration.
- [ ] Merge `feature/EAP-07-disable-booking-phase-1` (disables form submission and hides the WhatsApp button).
- [ ] "Nuestros clientes" shows Real Madrid, Barcelona and other clubs as clients. Remove them unless you have permission.
- [ ] `src/locations.ts` contains demo map points.
- [ ] Get a Google Maps API key and Map ID, or accept the basic embedded map.
- [ ] Spelling is mixed: "Pichanga" (title, header) and "Pixanga" (map section).
- [ ] Review open issues #4 (logo) and #8 (title position) and close them if done.
- [ ] Merge PR #13 (`develop` -> `main`).

## 1. AWS

1. **S3 > Create bucket**: name `pixanga-total-prod-<account-id>`, region `us-east-1`. Keep "Block all public access" on and Object Ownership "Bucket owner enforced". Do not enable static website hosting.
2. **CloudFront > Create distribution**: origin = that bucket (not a website endpoint). Under origin access choose "Origin access control settings (recommended)" and create a control setting (Sign requests).
3. Set viewer protocol policy to "Redirect HTTP to HTTPS" and default root object to `index.html`.
4. Add the bucket policy (**S3 > Permissions > Bucket policy**):

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "AllowCloudFrontServicePrincipalReadOnly",
    "Effect": "Allow",
    "Principal": { "Service": "cloudfront.amazonaws.com" },
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::BUCKET_NAME/*",
    "Condition": { "StringEquals": { "AWS:SourceArn": "arn:aws:cloudfront::ACCOUNT_ID:distribution/DISTRIBUTION_ID" } }
  }]
}
```

5. **IAM**: create user `octopus-deployer` with only `s3:ListBucket` (bucket), `s3:PutObject` and `s3:PutObjectAcl` (bucket/*), and `cloudfront:CreateInvalidation` (distribution). Create an access key. Never commit it: this repository is public. (OIDC avoids long-lived keys and is a good follow-up.)

## 2. Octopus Cloud

1. Create a free Octopus Cloud instance.
2. **Infrastructure > Environments**: add `Production`.
3. **Deploy > Manage > Accounts > Add Account > AWS Account**: name `aws-pixanga`, paste the access key, **Save and test**.
4. Create project `pixanga-total`. Add variables:
   - `AwsAccount` (type AWS Account) = `aws-pixanga`
   - `S3.Bucket` = bucket name
   - `CloudFront.DistributionId` = distribution ID
5. Process, step 1: **Upload a package to an AWS S3 bucket**
   - Account `#{AwsAccount}`, region `us-east-1`, bucket `#{S3.Bucket}`, package `pixanga-total` from the built-in feed.
   - Choose "Individual files from the package". Canned ACL: `bucket-owner-full-control`.
   - Selection `assets/**/*`: metadata `Cache-Control: max-age=31536000, immutable`.
   - Selections `index.html`, `footer-bg.png`, `clubs/*`, `fields/*`: metadata `Cache-Control: no-cache`.
6. Process, step 2: **Run an AWS CLI Script** (same account and region, Hosted Ubuntu worker with the `octopusdeploy/worker-tools` execution container):

```bash
aws cloudfront create-invalidation --distribution-id "#{CloudFront.DistributionId}" --paths "/*"
```

7. Create an API key (**your profile > My API Keys**) for TeamCity.

## 3. TeamCity (On-Premises Professional, free, in Docker)

`ci/agent.Dockerfile` (create it outside or inside the repo):

```dockerfile
FROM jetbrains/teamcity-agent
USER root
RUN apt-get update && apt-get install -y --no-install-recommends gnupg curl ca-certificates apt-transport-https zip \
 && curl -fsSL https://deb.nodesource.com/setup_24.x | bash - \
 && apt-get install -y nodejs \
 && install -m 0755 -d /etc/apt/keyrings \
 && curl -fsSL https://apt.octopus.com/public.key | gpg --dearmor -o /etc/apt/keyrings/octopus.gpg \
 && echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/octopus.gpg] https://apt.octopus.com/ stable main" > /etc/apt/sources.list.d/octopus.list \
 && apt-get update && apt-get install -y octopus-cli
USER buildagent
```

```bash
docker network create teamcity
docker run -d --name teamcity-server --network teamcity -p 8111:8111 \
  -v tc_data:/data/teamcity_server/datadir -v tc_logs:/opt/teamcity/logs \
  jetbrains/teamcity-server
docker build -t teamcity-agent-pixanga -f ci/agent.Dockerfile ci
docker run -d --name teamcity-agent --network teamcity \
  -e SERVER_URL="http://teamcity-server:8111" teamcity-agent-pixanga
```

1. Open `http://localhost:8111`, finish the setup wizard, then **Agents > Unauthorized > Authorize**.
2. **Create project > From a repository URL**: the GitHub HTTPS URL, default branch `refs/heads/main`.
3. **General Settings > Build number format**: `1.0.%build.counter%`.
4. **Parameters**:
   - `env.VITE_GOOGLE_MAPS_API_KEY` (password)
   - `env.VITE_GOOGLE_MAPS_MAP_ID`
   - `env.VITE_WHATSAPP_NUMBER` (country code, digits only; without it the button is hidden)
   - `env.OCTOPUS_URL`
   - `env.OCTOPUS_API_KEY` (password)
5. **Build steps** (Command Line):

```bash
# 1. Build
npm ci
npm run build

# 2. Package (files must be at the root of the zip)
cd dist && zip -r ../pixanga-total.%build.number%.zip .

# 3. Push and release
octopus package upload --package pixanga-total.%build.number%.zip --no-prompt
octopus release create --project pixanga-total --version %build.number% --package-version %build.number% --no-prompt
octopus release deploy --project pixanga-total --version %build.number% --environment Production --no-prompt
```

6. **Triggers > VCS Trigger** on `main`. Remove the last command if you prefer to approve deployments by hand in Octopus.

These steps use the `octopus` CLI instead of the TeamCity Octopus plugin, because the plugin expects the older `octo` CLI on Linux agents. Check flags with `octopus release create --help`.

## 4. Verify and roll back

- [ ] The CloudFront URL loads over HTTPS, with images, fonts and map.
- [ ] Direct S3 object URLs return "Access Denied".
- [ ] Restrict the Google Maps key to the CloudFront domain (HTTP referrer). The key is visible in the built JavaScript by design.
- Roll back: in Octopus, redeploy the previous release.

## References

- [Octopus S3 step](https://octopus.com/docs/deployments/aws/s3)
- [Octopus AWS accounts](https://octopus.com/docs/infrastructure/accounts/aws)
- [Octopus CLI](https://github.com/OctopusDeploy/cli)
- [CloudFront origin access control](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html)
