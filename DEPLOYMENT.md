```

### Method 2: Manual Deployment

If you prefer manual control:

```bash
# 1. Build the project
npm run build

# 2. Commit changes
git add .
git commit -m "Update portfolio"

# 3. Push to GitHub
git push origin main

# 4. GitHub Actions will automatically deploy
```

### Method 3: Using GitHub CLI

```bash
# Install GitHub CLI
npm install -g @github/cli

# Authenticate
gh auth login

# Deploy
gh workflow run deploy.yml
```

## 📝 Script Options

All deployment scripts support the following options:

| Option | Description |
|--------|-------------|
| `-h, --help` | Show help message |
| `-t, --test` | Run tests before building |
| `-b, --build` | Only build, don't deploy |
| `-f, --force` | Force deployment without confirmation |
| `-s, --status` | Show deployment status |

### Examples:

```bash
# Run tests before deploying
npm run update -- -t "Add new skills section"

# Only build (don't deploy)
npm run update -- -b

# Force deployment without confirmation
npm run update -- -f "Quick fix"

# Show deployment status
npm run update -- -s
```

## 🔍 Monitoring Deployment

### 1. GitHub Actions
- Go to: `https://github.com/ItsOrv/Orv-Portfolio-Site/actions`
- Check the status of your deployment
- View logs if there are any issues

### 2. Your Live Site
- URL: `https://itsorv.github.io/Orv-Portfolio-Site/`
- It may take 5-10 minutes for changes to be live

### 3. Build Status
The GitHub Actions workflow will:
- ✅ Install dependencies
- ✅ Build the project
- ✅ Deploy to GitHub Pages
- ✅ Update your live site

## 🛠️ Troubleshooting

### Common Issues:

#### 1. Authentication Error (403)
```
remote: Permission to ItsOrv/Orv-Portfolio-Site.git denied
```
**Solution:**
- Use Personal Access Token instead of password
- Or set up SSH key authentication
- Or use GitHub CLI

#### 2. Build Failures
```
Build failed in 18.11s
```
**Solution:**
- Check for TypeScript errors: `npm run build`
- Fix any linting issues: `npm run lint`
- Ensure all dependencies are installed: `npm install`

#### 3. GitHub Actions Not Triggering
**Solution:**
- Ensure GitHub Pages is enabled in repository settings
- Check that the workflow file is in `.github/workflows/`
- Verify you're pushing to the `main` branch

#### 4. Site Not Updating
**Solution:**
- Wait 5-10 minutes for GitHub Pages to update
- Check GitHub Actions logs for errors
- Clear browser cache
- Check the correct URL: `https://itsorv.github.io/Orv-Portfolio-Site/`

## 📊 Performance Monitoring

The deployed site includes:
- **Analytics**: Track user behavior and performance
- **Core Web Vitals**: Monitor loading performance
- **Error Tracking**: Automatic error reporting
- **Performance Metrics**: Real-time performance data

## 🔄 Continuous Deployment

Once set up, your deployment process is fully automated:

1. **Make changes** to your code
2. **Run deployment script** with a commit message
3. **GitHub Actions** automatically builds and deploys
4. **Your site updates** within minutes

## 📚 Additional Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [React Deployment Best Practices](https://create-react-app.dev/docs/deployment/)

## 🆘 Getting Help

If you encounter issues:

1. **Check the logs** in GitHub Actions
2. **Review this guide** for common solutions
3. **Test locally** with `npm run build` and `npm run preview`
4. **Check the repository** for similar issues
5. **Contact support** if needed

## 🎉 Success!

Once everything is set up, you can update your portfolio with a simple command:

```bash
npm run update "Add new project showcase"
```

Your site will be automatically updated at: `https://itsorv.github.io/Orv-Portfolio-Site/`

---

**Happy Deploying! 🚀**
