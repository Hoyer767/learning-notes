# Git 常用工作流

## 查看状态

```bash
git status
git diff
```

提交前先确认修改范围，避免把缓存、凭据或无关文件混入提交。

## 创建提交

```bash
git add docs/
git commit -m "docs: add Python notes"
```

好的提交通常只表达一个完整意图，并使用能说明原因的提交信息。

## 分支开发

```bash
git switch -c docs/python-notes
# 编辑并提交
git switch main
git merge docs/python-notes
```

::: warning
不要在不理解影响的情况下执行 `git reset --hard` 或强制推送，它们可能丢失尚未备份的工作。
:::

## 提交前检查

```bash
npm run docs:build
git status
```

先构建可以发现失效的站内链接和渲染问题。

