# Git・GitHub 操作と管理ガイド

> **サブページ構成版** は `docs/git-github/` にあります。  
> 目次: [git-github/README.md](./git-github/README.md)

---

プロジェクトでのソースコード管理の流れと、基本的な操作をまとめたドキュメントです。

---

## 1. Git と GitHub の関係

| 名前 | 役割 |
|------|------|
| **Git** | バージョン管理ツール。ローカルで履歴を管理する |
| **GitHub** | Git のリポジトリをホストするサービス（保管場所） |

- **Git** … ローカルで履歴を記録する道具
- **GitHub** … その履歴を置く共有の場所（GitLab, Bitbucket など類似サービスあり）

---

## 2. 全体の流れ

```
自分のPC（ローカル）                    GitHub（リモート）

開発・編集
    ↓
git add → git commit
    ↓
  ローカルの Git に記録  ───── push ─────→  GitHub に反映
                                                    ↑
  ローカルに取得  ←──── pull ←──── 最新を取得  ←── 他の人も push
```

---

## 3. 基本コマンド一覧

| コマンド | 説明 | 使うタイミング |
|----------|------|----------------|
| `git clone <URL>` | リポジトリを取得 | 初回のみ |
| `git pull` | リモートの最新を取得 | 作業開始時、定期的に |
| `git add .` | 変更をステージに載せる | commit の前 |
| `git commit -m "メッセージ"` | ローカルに記録 | 変更の区切りごと |
| `git push` | リモートに送る | 共有したいとき |
| `git status` | 状態を確認 | いつでも |
| `git log` | 履歴を表示 | 確認したいとき |

---

## 4. プロジェクト参加時の流れ

### 4.1 初回セットアップ

```
1. リポジトリの URL を受け取る
   例: https://github.com/company/project-name.git

2. 任意のフォルダで clone
   git clone https://github.com/company/project-name.git

3. プロジェクトフォルダに入る
   cd project-name

4. 開発開始
```

### 4.2 毎日の作業開始時

```
git pull
```
→ 他のメンバーの変更を自分の PC に取り込む

---

## 5. 変更を共有する流れ（基本）

```
1. コードを編集する

2. 変更を確認
   git status

3. ステージに載せる
   git add .
   （または git add ファイル名）

4. ローカルに記録
   git commit -m "〇〇を修正"

5. GitHub に送る
   git push
```

---

## 6. ブランチ運用（チーム開発でよく使う）

### 6.1 ブランチのイメージ

```
main（本番・共有ブランチ）
  │
  ├─ feature/add-login（自分の作業ブランチ）
  ├─ feature/fix-bug
  └─ ...
```

### 6.2 基本的な流れ

```
1. main を最新にする
   git checkout main
   git pull

2. 作業用ブランチを作成して移動
   git checkout -b feature/自分の作業名

3. 開発・add・commit

4. push（初回はブランチも作成される）
   git push -u origin feature/自分の作業名

5. GitHub で Pull Request（PR）を作成
   main へのマージを依頼

6. レビュー後、main にマージ
```

### 6.3 ブランチ関連コマンド

| コマンド | 説明 |
|----------|------|
| `git branch` | ブランチ一覧 |
| `git checkout -b ブランチ名` | 新規ブランチ作成＆移動 |
| `git checkout ブランチ名` | ブランチ切り替え |
| `git branch -d ブランチ名` | ブランチ削除（ローカル） |

---

## 7. よくある操作パターン

### 7.1 直前の commit メッセージを直す

```
git commit --amend -m "修正したメッセージ"
```

### 7.2 ステージを取り消す

```
git reset HEAD ファイル名
```

### 7.3 ファイルの変更を取り消す（未 commit のもの）

```
git checkout -- ファイル名
```
※ 注意：変更は消える

### 7.4 どのファイルが変更されているか確認

```
git status
git diff          （ステージ前の差分）
git diff --staged （ステージ後の差分）
```

---

## 8. トラブル時の確認

### 8.1 競合（コンフリクト）が起きた場合

```
git pull で「CONFLICT」と出る
  → ファイル内に <<<<<<< ======= >>>>>>> が入る
  → 手動でどちらを残すか編集
  → git add → git commit で解消
```

### 8.2 リモートの状態を確認

```
git fetch
git log origin/main
```

### 8.3 今どのブランチにいるか

```
git branch
（* がついているのが現在のブランチ）
```

---

## 9. 用語メモ

| 用語 | 意味 |
|------|------|
| **リポジトリ** | プロジェクトの履歴をまとめたもの |
| **コミット** | 変更を1つの単位として記録すること |
| **ステージ** | commit の対象にする前の「候補」状態 |
| **プッシュ** | ローカルの履歴をリモートに送ること |
| **プル** | リモートの履歴をローカルに取得すること |
| **マージ** | ブランチ同士を統合すること |
| **Pull Request（PR）** | マージの依頼・レビュー依頼 |
| **クローン** | リモートからリポジトリを取得すること |

---

## 10. チーム開発での心がけ

- **作業開始前に `git pull`** して最新を取る
- **小まめに commit** する（何を変えたか分かるメッセージを書く）
- **main を直接触らない**（ブランチを作って作業）
- **PR でレビューを受ける** 文化なら、その流れを守る
- **`.gitignore`** でパスワードや環境変数は除外する

---

## 11. 参考リンク

- [Git 公式ドキュメント](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com/ja)
- [Git の基本（サルでもわかる）](https://backlog.com/ja/git-tutorial/)
