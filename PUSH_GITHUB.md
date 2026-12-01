# Push Busy Accounting to GitHub

## Prerequisites

1. Create a GitHub account at https://github.com if you don't have one
2. Git is already installed (we initialized a repo earlier)

## Step 1: Create Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `busy-accounting` (or your preferred name)
3. Description: `Accounting application like Busy for MSME GST management`
4. Choose: `Public` (free) or `Private`
5. **Do NOT** initialize with README, .gitignore, or license
6. Click "Create repository"

## Step 2: Add Remote and Push

Run these commands in your terminal:

```bash
# Replace USERNAME with your GitHub username
git remote add origin git@github.com:USERNAME/busy-accounting.git

# Or use HTTPS:
# git remote add origin https://github.com/USERNAME/busy-accounting.git

# Push to GitHub
git push -u origin main
```

## Step 3: Verify

1. Refresh your GitHub page
2. You should see all your files including:
   - `backend/` folder with Express API
   - `frontend/` folder with React app
   - Git history with 3 commits

## What Will Be Pushed

Your repository contains:
- **Backend**: Node.js/Express API with Sequelize models
- **Frontend**: React application with 7 pages
- **Git history**: 3 commits with full version history
- **Configuration**: .env, package.json files

## Important Notes

1. **Security**: The `.env` file contains your JWT secret and DB password. These are NOT committed to the repo (good!), but you'll need to set them in GitHub repository settings → Secrets if needed.

2. **Database**: You'll need to set up PostgreSQL separately or use a service like ElephantSQL, Supabase, or Railway.

3. **API Keys**: If you add any APIs later, add them to GitHub Secrets, not in code.

## Quick Alternative (One-Liner)

If you prefer HTTPS over SSH:

```bash
git remote add origin https://github.com/USERNAME/busy-accounting.git
git push -u origin main
```

You'll be prompted for your GitHub username and personal access token (PAT) if 2FA is enabled.