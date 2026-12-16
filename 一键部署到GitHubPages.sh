#!/bin/bash
# 一键把网站推送到 GitHub Pages
# 用法：在 personal-site 文件夹里右键 → Open Git Bash here → 输入 bash 一键部署到GitHubPages.sh

echo "=========================================="
echo "  倔犟小诺的个人站 - 一键部署到 GitHub Pages"
echo "=========================================="
echo ""

read -p "请输入你的 GitHub 用户名（直接回车用默认值 lwnxiaonuo）: " GH_USER
if [ -z "$GH_USER" ]; then
  GH_USER="lwnxiaonuo"
fi
echo "使用的用户名: $GH_USER"

REPO="${GH_USER}.github.io"
echo ""
echo "将推送到仓库: https://github.com/$GH_USER/$REPO"
echo "（如果你还没在 GitHub 网页上创建这个仓库，现在去创建一个同名的空仓库）"
echo ""
read -p "创建好了吗？回车继续，或输入 q 退出: " CONFIRM
if [ "$CONFIRM" = "q" ]; then
  echo "已退出。创建好仓库后再运行本脚本。"
  exit 0
fi

echo ""
echo "--- 设置远程仓库 ---"
git remote remove origin 2>/dev/null
git remote add origin "https://github.com/$GH_USER/$REPO.git"
git branch -M main

echo "--- 提交最新改动 ---"
git add .
git commit -m "deploy site" 2>/dev/null || echo "（没有新改动，跳过提交）"

echo "--- 推送到 GitHub ---"
git push -u origin main

if [ $? -eq 0 ]; then
  echo ""
  echo "=========================================="
  echo "  推送成功！"
  echo "=========================================="
  echo "接下来只需在 GitHub 网页上开启 Pages："
  echo "  1. 打开 https://github.com/$GH_USER/$REPO"
  echo "  2. 点 Settings（设置）→ 左侧 Pages"
  echo "  3. Build and deployment 里 Source 选 GitHub Actions"
  echo "  4. 等 1-2 分钟，访问 https://$GH_USER.github.io"
  echo ""
else
  echo ""
  echo "推送失败。如果弹出登录窗口，请用 GitHub 账号登录；"
  echo "如果提示密码错误，GitHub 现在需要用 Token 代替密码（可以再问我怎么生成）。"
fi
