#!/bin/bash

echo "========================================"
echo " Push LakeGrove Tracker to GitHub"
echo "========================================"
echo ""
echo "Please provide your GitHub username when prompted."
echo ""

read -p "Enter your GitHub username: " GITHUB_USERNAME

echo ""
echo "Adding remote repository..."
git remote add origin https://github.com/$GITHUB_USERNAME/lakegrove-tracker.git

echo ""
echo "Pushing code to GitHub..."
git push -u origin main

echo ""
echo "========================================"
echo " Done! Check your GitHub repository."
echo "========================================"



