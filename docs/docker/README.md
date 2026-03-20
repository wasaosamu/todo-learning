# Docker 操作と環境構築ガイド

アプリと実行環境を「コンテナ」にまとめ、どこでも同じように動かすためのガイドです。

---

## 目次（サブページ）

| ページ | 内容 |
|--------|------|
| [01. 概要と基本](./01-概要と基本.md) | Docker とは、Docker Desktop、用語 |
| [02. インストールとセットアップ](./02-インストールとセットアップ.md) | インストール手順、初回確認 |
| [03. 基本コマンド](./03-基本コマンド.md) | docker run、docker-compose など |
| [04. プロジェクトでの利用](./04-プロジェクトでの利用.md) | GitHub から取得、環境の起動 |

---

## クイックリファレンス

```
# 初回確認
docker run hello-world

# プロジェクトで環境を起動
git clone <リポジトリ>
cd <プロジェクト>
docker-compose up

# 停止
docker-compose down
```

---

## 参考リンク

- [Docker 公式ドキュメント](https://docs.docker.com/)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Docker Compose リファレンス](https://docs.docker.com/compose/compose-file/)
