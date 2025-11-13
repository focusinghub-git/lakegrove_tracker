@echo off
echo ========================================
echo  Push to GitHub - Authentication Required
echo ========================================
echo.
echo When prompted:
echo   Username: focusinghub-git
echo   Password: Paste your Personal Access Token (NOT your GitHub password)
echo.
echo If you don't have a token, create one at:
echo   https://github.com/settings/tokens
echo.
pause
echo.
git push -u origin main
echo.
if %ERRORLEVEL% EQU 0 (
    echo ========================================
    echo  Success! Code pushed to GitHub!
    echo ========================================
    echo.
    echo Your repository: https://github.com/focusinghub-git/lakegrove_tracker
) else (
    echo ========================================
    echo  Push failed. Check your credentials.
    echo ========================================
)
pause

