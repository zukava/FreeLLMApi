# ⚡ Quick Deploy (30 seconds)

## One-Click Deploy to AWS Amplify

### 1. **Push Code to GitHub**
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2. **Go to Amplify**
👉 https://console.aws.amazon.com/amplify/ → **Create app** → **Deploy an app**

### 3. **Connect GitHub**
- Select your repo
- Pick `main` branch
- Click **Next**

### 4. **Set Environment Variables**
Add these in the console:

```
ENCRYPTION_KEY=<run: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))">
NODE_ENV=production
```

### 5. **Deploy**
Click **Deploy** and wait ~5-10 minutes ✨

---

## Done! 🎉

Your app is live at: `https://YOUR_APP_ID.amplifyapp.com`

**Need help?** Check `DEPLOYMENT_GUIDE.md`
