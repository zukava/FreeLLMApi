# AWS Amplify One-Click Deployment Guide

This guide will help you deploy the full-stack freellmapi application to AWS Amplify with a single click.

## Prerequisites

1. **AWS Account** - [Create one here](https://aws.amazon.com/free/)
2. **GitHub Account** - Your repository must be on GitHub
3. **AWS CLI** (optional) - For local testing

## Automated Deployment Steps

### Step 1: Push to GitHub

Make sure your code is committed and pushed to GitHub:

```bash
git add .
git commit -m "Add Amplify deployment configuration"
git push origin main
```

### Step 2: Connect to AWS Amplify Console

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click **"Create app"**
3. Select **"Deploy an app"**
4. Choose **GitHub** as the repository service
5. Authorize and select your `freellmapi` repository
6. Select the branch (usually `main`)

### Step 3: Configure Build Settings

The amplify.yml file is already configured, but you can verify:

- **Frontend**: Client build output → `client/dist`
- **Backend**: Server build output → `server/dist`
- Both are configured for automatic building and deployment

### Step 4: Set Environment Variables

In the Amplify Console, add these environment variables:

**For the Frontend:**
- `VITE_API_URL=https://YOUR_API_ENDPOINT.amplifyapp.com/api`

**For the Backend:**
- `NODE_ENV=production`
- `PORT=3001`
- `ENCRYPTION_KEY=` (Generate with: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
- `DATABASE_PATH=/tmp/data.db`

### Step 5: Deploy

1. Click **"Next"**
2. Review the build settings
3. Click **"Deploy"**
4. Amplify will build and deploy automatically!

## What Happens During Deployment

1. **Frontend Build**
   - Runs `npm run build` in the client workspace
   - Outputs static files to `client/dist`
   - Deployed to CDN (CloudFront)

2. **Backend Build**
   - Runs `npm run build` in the server workspace
   - Outputs compiled files to `server/dist`
   - Containerized and deployed to Lambda

3. **Database**
   - SQLite database is created in `/tmp` (ephemeral)
   - For persistent storage, consider migrating to DynamoDB or RDS

## Post-Deployment

### Access Your App

- **Frontend**: `https://YOUR_AMPLIFY_DOMAIN.amplifyapp.com`
- **API**: `https://YOUR_AMPLIFY_DOMAIN.amplifyapp.com/api`

### Monitor Logs

In Amplify Console:
1. Go to **"Deployments"**
2. Click on any deployment to view build logs
3. Check **"Monitoring"** tab for runtime errors

### Update Backend Environment Variables

1. Go to **App settings** → **Environment variables**
2. Add or update variables
3. Click **"Deploy"** to redeploy with new variables

## Troubleshooting

### Issue: Build Fails

- Check the build logs in Amplify Console
- Ensure all environment variables are set
- Verify `package.json` scripts are correct

### Issue: API Not Responding

- Verify `ENCRYPTION_KEY` is set
- Check database connectivity
- Review Lambda logs in CloudWatch

### Issue: CORS Errors

Update server CORS configuration:

```typescript
// In server/src/app.ts
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
```

## Advanced Configuration

### Custom Domain

1. In Amplify Console, go to **"Domain management"**
2. Add your custom domain
3. Configure DNS records

### Auto-Deployments

- Commits to `main` automatically trigger deployments
- Configure branch protection rules in GitHub

### Rollback

1. In **"Deployments"**, find the previous successful deployment
2. Click **"Redeploy"**

## Cost Estimation

- **Frontend**: Free tier (260 build minutes/month, 1 GB storage)
- **Backend (Lambda)**: ~$0.20/million requests + data transfer
- **Database (SQLite in /tmp)**: Free (ephemeral, data lost on redeploy)

For production, consider:
- AWS RDS for persistent database (~$10/month)
- DynamoDB for NoSQL (~pay-per-request)

## Support

For issues:
1. Check [AWS Amplify Docs](https://docs.amplify.aws/)
2. Review [Express.js deployment guide](https://expressjs.com/en/advanced/best-practice-performance.html)
3. Join the [AWS Amplify Community](https://amplify.aws/community/)
