# Fix GitHub Authentication Issue

## Problem
Git is using cached credentials for user "Soulwhole" instead of "focusinghub-git".

## Solution Options

### Option 1: Use Personal Access Token (Recommended)

1. **Create a Personal Access Token:**
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Name: `lakegrove-tracker-deploy`
   - Expiration: Choose 90 days or No expiration
   - Scopes: Check `repo` (full control of private repositories)
   - Click "Generate token"
   - **COPY THE TOKEN** (you won't see it again!)

2. **Use the token when pushing:**
   - When Git asks for password, paste the token instead
   - Username: `focusinghub-git`

### Option 2: Clear Cached Credentials

Run these commands in PowerShell (as Administrator):

```powershell
# Remove cached GitHub credentials
cmdkey /delete:LegacyGeneric:target=git:https://github.com
cmdkey /delete:LegacyGeneric:target=gh:github.com:Soulwhole
cmdkey /delete:LegacyGeneric:target=GitHub - https://api.github.com/Soulwhole
```

Then try pushing again - it will prompt for credentials.

### Option 3: Use GitHub CLI

```bash
# Install GitHub CLI if not installed
winget install GitHub.cli

# Login
gh auth login

# Then push
git push -u origin main
```

---

## Quick Fix - Try This First

Run this command, and when prompted:
- Username: `focusinghub-git`
- Password: Use a Personal Access Token (not your GitHub password)

```bash
git push -u origin main
```



