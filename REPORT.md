# 日報：todo-learning 学習メモ

**日付**: 2026-03-17（月）
**対象プロジェクト**: todo-learning（Next.js + NestJS の Todo アプリ）

---

## 起動手順

```
① docker start todo-postgres          （PostgreSQL を起動）
② cd backend && npm run start:dev     → ポート 3001
③ cd frontend && npm run dev          → ポート 3002

ブラウザ: http://localhost:3002

psql に入る:
docker exec -it todo-postgres psql -U postgres -d todo
```

---

## 本日実施したこと

- **Docker Desktop のインストール**（docker.com からダウンロード → アプリに格納 → Accept・Finish・Skip）
- **PostgreSQL を Docker で起動**（`docker run --name todo-postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=todo -p 5432:5432 -d postgres`）
- **TypeORM + PostgreSQL で DB 永続化**（Entity 化、app.module 接続、todos.service を Repository に変更）
- **docs/コード解説.md の作成**（ざっくり解説 + 行ごと解説）
- **psql で基本 SQL を手打ち**（SELECT / WHERE / ORDER BY / COUNT / INSERT / UPDATE / DELETE）

---

## 本日学んだこと

### Docker・PostgreSQL

- **イメージ** = 設計図（Docker Hub から取得）。**コンテナ** = その設計図から起動した「動いているサーバー」
- **todo-postgres** = コンテナ名、**todo** = データベース名
- 起動確認: Docker Desktop の「Containers」または `docker ps`

### TypeORM

- **ORM** = オブジェクト（クラス）と DB テーブルをつなぐ通訳。SQL を書かずメソッドで操作
- **Entity** = クラスとテーブルの対応（`@Entity`, `@Column`）
- **Repository** = `find()` / `save()` / `delete()` などで DB 操作
- `synchronize: true` で Entity の変更を DB に自動反映（開発用。本番では false）

### 基本 SQL

```sql
-- テーブル一覧 / 構造確認（psql コマンド）
\dt
\d todo

-- 全件取得
SELECT * FROM todo;

-- 条件で絞り込み
SELECT * FROM todo WHERE completed = false;

-- 並べ替え（新しい順）
SELECT * FROM todo ORDER BY "createdAt" DESC;

-- カラム指定・件数
SELECT id, title FROM todo;
SELECT COUNT(*) FROM todo;

-- 追加
INSERT INTO todo (title, completed, "createdAt") VALUES ('SQL練習', false, now());

-- 更新
UPDATE todo SET completed = true WHERE title = 'SQL練習';

-- 削除
DELETE FROM todo WHERE title = 'SQL練習';
```

- `f` = false（未完了）、`t` = true（完了）… PostgreSQL boolean の表示
- **`WHERE` なしの UPDATE / DELETE は全件対象になるので注意**
- TypeORM との対応: `find()` = SELECT、`save()` = INSERT/UPDATE、`delete()` = DELETE

### 各ファイルの役割（控え）

| ファイル | 何をしているか |
|----------|----------------|
| **main.ts** | アプリ起動。ValidationPipe・CORS・ポート 3001 で待ち受け |
| **app.module.ts** | PostgreSQL 接続設定と TodosModule を読み込む |
| **todo.entity.ts** | Todo の形を定義。DB の todo テーブルと対応 |
| **create-todo.dto.ts** | 追加時に受け取る body（title） |
| **update-todo.dto.ts** | 更新時に受け取る body（title, completed 任意） |
| **todos.controller.ts** | /todos の GET・POST・PATCH・DELETE の入口 |
| **todos.service.ts** | TypeORM で DB の取得・追加・更新・削除 |
| **page.tsx** | 画面の中心。state と API 呼び出し、子に props を渡す |
| **TodoItem.tsx** | 1 件の表示・完了トグル・編集・削除 |

※ 詳細は `docs/コード解説.md`

---

## クイズ結果（本日）

10問中 7問正解。

| 問 | 正誤 | ポイント |
|----|------|---------|
| 4 | ❌ | イメージ / コンテナの順。A が正解 |
| 6 | ❌ | 全件取得は `find()`（B）。`create()` は Entity の組み立てのみ |
| 7 | ❌ | URL の画面担当は `page.tsx`（B）。`layout.tsx` は共通レイアウト |

---

## ハローワーク メモ（3月31日対応）

- **認定日**: 3月31日
- **就職予定**: 4月1日〜

### 3月31日にやること

1. **認定手続き**（いつも通り）
2. **「4月1日から就職します」と窓口で報告**
3. **「再就職手当はもらえますか？」と確認する**

### ポイント

- 就職前日（3月31日）に報告するのはルール通りで不正ではない
- 3月31日分までの給付は正当に受け取れる
- **再就職手当**: 給付日数が3分の1以上残っていればもらえる可能性あり
  - 残日数 3分の2以上 → 給付残額の **70%**
  - 残日数 3分の1以上 → 給付残額の **60%**

---

## 本日追加分：JWT 認証の準備

### インストールしたパッケージ

```bash
npm install @nestjs/passport @nestjs/jwt passport passport-jwt passport-local bcrypt @types/passport-jwt @types/passport-local @types/bcrypt
```

### 各パッケージの役割

| パッケージ | 役割 |
|------------|------|
| `@nestjs/passport` | NestJS で Passport を使うためのラッパー |
| `@nestjs/jwt` | JWT を発行・検証するモジュール |
| `passport` | 認証処理の基盤ライブラリ |
| `passport-jwt` | JWT を使った認証ストラテジー |
| `passport-local` | ID・パスワードを使った認証ストラテジー |
| `bcrypt` | パスワードをハッシュ化するライブラリ |

### JWT とは

- ログイン後にサーバーが発行する「トークン（身分証明書）」
- トークン自体にユーザー情報（userId など）が入っている
- サーバーは状態を持たない（ステートレス）→ DB を見なくても検証できる
- Oracle クレデンシャルストア（セッション型）との違い：
  - セッション型 = サーバーが「誰がログイン中か」を DB で管理
  - JWT = クライアントがトークンを持ち歩く。サーバーは署名の検証だけ

### bcrypt とは

- パスワードをハッシュ値に変換して DB に保存する
- ハッシュは元に戻せないので、漏洩しても安全

### 流れのイメージ

```
ユーザー登録時: パスワード → bcrypt でハッシュ化 → DB に保存
ログイン時:     入力パスワード → bcrypt で照合 → 一致したら JWT を発行
API アクセス時: JWT を送信 → passport-jwt で検証 → OK なら処理続行
```

---

## 本日追加分：JWT 認証の実装

### 作成したファイル

| ファイル | 内容 |
|----------|------|
| `src/auth/entities/user.entity.ts` | users テーブルの定義（id / email / password / name / createdAt） |
| `src/auth/dto/register.dto.ts` | 登録リクエストの型（email / password 6文字以上 / name） |
| `src/auth/dto/login.dto.ts` | ログインリクエストの型（email / password） |
| `src/auth/auth.service.ts` | 登録・ログインのロジック（bcrypt ハッシュ化 / JWT 発行） |
| `src/auth/auth.controller.ts` | `POST /auth/register` と `POST /auth/login` のエンドポイント |
| `src/auth/jwt.strategy.ts` | Bearer トークンを検証する Passport ストラテジー |
| `src/auth/auth.module.ts` | 上記をまとめて JwtModule・PassportModule を登録 |

### 動作確認済みの API

```bash
# ユーザー登録
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"テストユーザー"}'
# → { id, email, name, createdAt } が返る

# ログイン → JWT 取得
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
# → { "access_token": "eyJhbGci..." } が返る
```

### JWT トークンの構造

```
eyJhbGci...   ← ヘッダー（アルゴリズム情報）
.
eyJzdWIi...   ← ペイロード（sub=ユーザーID / email / iat=発行日時 / exp=有効期限）
.
FgqtJCsz...   ← 署名（改ざん検知）
```

- 有効期限: **24時間**
- パスワードは bcrypt でハッシュ化して保存（平文では保存しない）

### JWT Guard の実装・Todo への適用

**追加ファイル：** `src/auth/jwt-auth.guard.ts`

```typescript
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
```

`todos.controller.ts` に `@UseGuards(JwtAuthGuard)` を追加 → 全エンドポイントにトークン検証を適用。

### 動作確認結果

| テスト | 結果 |
|--------|------|
| トークンなしで `GET /todos` | `401 Unauthorized` で弾かれる ✅ |
| ログインして JWT トークン取得 | `access_token` が返ってくる ✅ |
| トークンつきで `GET /todos` | Todo 一覧が返ってくる ✅ |

### バックエンド JWT 認証 完了

```
未ログイン → GET /todos → 401 Unauthorized
ログイン済み（トークンあり） → GET /todos → 200 OK + データ返却
```

### 次のステップ候補

- フロントエンドにログイン画面を作る
- トークンを localStorage に保存してリクエストに付与する

---

## 本日追加分：SQL 深掘り（JOIN / GROUP BY）

### 実施したこと

- `CREATE TABLE` で users テーブルを作成
- `ALTER TABLE ADD COLUMN` で todo に user_id カラムを追加
- INNER JOIN / LEFT JOIN の違いを実践
- GROUP BY + COUNT でユーザーごとの件数集計

### 学んだ SQL

```sql
-- テーブル作成
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL
);

-- カラム追加
ALTER TABLE todo ADD COLUMN user_id INTEGER;

-- INNER JOIN（両方に一致するものだけ）
SELECT todo.id, todo.title, users.name
FROM todo
INNER JOIN users ON todo.user_id = users.id;

-- LEFT JOIN（左テーブルは全件・右に一致しなければ NULL）
SELECT todo.id, todo.title, users.name
FROM todo
LEFT JOIN users ON todo.user_id = users.id;

-- GROUP BY + COUNT（ユーザーごとの件数集計）
SELECT users.name, COUNT(todo.id) AS todo_count
FROM users
LEFT JOIN todo ON users.id = todo.user_id
GROUP BY users.name;

-- WHERE + GROUP BY（完了済みだけ集計）
SELECT users.name, COUNT(todo.id) AS completed_count
FROM users
LEFT JOIN todo ON users.id = todo.user_id
WHERE todo.completed = true
GROUP BY users.name;
```

### ポイント

| コマンド | 意味 |
|---------|------|
| `CREATE TABLE` | テーブルを作成 |
| `ALTER TABLE ADD COLUMN` | カラムを追加 |
| `INNER JOIN` | 両方に一致するものだけ結合 |
| `LEFT JOIN` | 左テーブルは全件・右は一致しなければ NULL |
| `GROUP BY` | グループ化して集計 |
| `COUNT()` | 件数を数える |
| `AS` | 列名に別名（エイリアス）をつける |

---

## 全体の流れ・総まとめ

### 全体像

```
ブラウザ（Next.js）
    ↓ HTTP リクエスト（Authorization: Bearer トークン）
NestJS（バックエンド API）
    ↓ JWT 検証 → OK なら処理
PostgreSQL（DB）
    ↓ データを返す
NestJS → ブラウザへ返却
```

---

### フェーズ1：フロントエンド（Next.js）

```
frontend/src/app/
├── page.tsx           ← 画面の中心。state と API 呼び出しを管理
├── types.ts           ← Todo の型定義
└── components/
    ├── TodoForm.tsx   ← 入力フォーム
    ├── TodoList.tsx   ← 一覧表示
    ├── TodoItem.tsx   ← 1件ごとの表示・操作
    └── TodoFilter.tsx ← フィルター（全件/未完了/完了）
```

`page.tsx` がデータを持ち（`useState`）、子コンポーネントに `props` で渡す。

---

### フェーズ2：バックエンド（NestJS）

```
backend/src/
├── main.ts                    ← アプリ起動・ポート3001で待ち受け
├── app.module.ts              ← 全モジュールの集約・DB接続設定
└── todos/
    ├── todos.controller.ts    ← URLとHTTPメソッドの入口
    ├── todos.service.ts       ← ビジネスロジック（実際の処理）
    ├── entities/
    │   └── todo.entity.ts     ← DBテーブルの設計図
    └── dto/
        ├── create-todo.dto.ts ← 追加時のリクエスト形式
        └── update-todo.dto.ts ← 更新時のリクエスト形式
```

**リクエストの流れ：**
```
HTTP リクエスト
→ Controller（入口・URLの振り分け）
→ Service（実際の処理）
→ DB（データの読み書き）
→ レスポンス返却
```

---

### フェーズ3：DB（PostgreSQL + TypeORM）

**Docker コマンド**

```bash
# PostgreSQL コンテナを作成・起動（初回のみ）
docker run --name todo-postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=todo \
  -p 5432:5432 \
  -d postgres
```

| オプション | 意味 |
|------------|------|
| `--name todo-postgres` | コンテナに名前をつける |
| `-e POSTGRES_PASSWORD=password` | DB のパスワードを設定 |
| `-e POSTGRES_DB=todo` | 最初から `todo` という DB を作る |
| `-p 5432:5432` | Mac の 5432 番ポートと DB の 5432 番をつなぐ |
| `-d` | バックグラウンドで起動 |
| `postgres` | Docker Hub から取得するイメージ名 |

```bash
# 2回目以降の起動
docker start todo-postgres

# psql（DB の操作画面）に入る
docker exec -it todo-postgres psql -U postgres -d todo
```

**TypeORM とは**

SQL を書かずにクラス（Entity）で DB を操作できる仕組み。

```typescript
// Entity = テーブルの設計図
@Entity('todo')
export class Todo {
  @PrimaryGeneratedColumn() id: number;
  @Column() title: string;
  @Column() completed: boolean;
}

// Repository = DB 操作のメソッド群
this.todoRepository.find()     // SELECT * FROM todo
this.todoRepository.save(todo) // INSERT / UPDATE
this.todoRepository.delete(id) // DELETE
```

---

### フェーズ4：JWT 認証

**パッケージの役割**

| パッケージ | 役割 |
|------------|------|
| `bcrypt` | パスワードをハッシュ化（元に戻せない暗号化） |
| `@nestjs/jwt` | JWT トークンの発行・検証 |
| `passport-jwt` | リクエストからトークンを取り出す仕組み |
| `@nestjs/passport` | NestJS で Passport を使うラッパー |

**認証の全体フロー**

```
【登録時】
ユーザー → POST /auth/register（email, password, name）
→ bcrypt でパスワードをハッシュ化
→ DB の users テーブルに保存
→ ユーザー情報を返す（パスワードは除く）

【ログイン時】
ユーザー → POST /auth/login（email, password）
→ DB からメールアドレスでユーザー検索
→ bcrypt でパスワードを照合
→ 一致したら JWT トークンを発行して返す

【API アクセス時】
ユーザー → GET /todos（Authorization: Bearer トークン）
→ JwtAuthGuard がトークンを検証
→ 正しければ処理続行 → Todo 一覧を返す
→ 不正 or なければ 401 Unauthorized
```

**動作確認に使った curl コマンド**

```bash
# 登録
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"テストユーザー"}'

# ログイン → トークン取得
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# トークンなし → 401
curl http://localhost:3001/todos

# トークンあり → 200 + データ
curl http://localhost:3001/todos \
  -H "Authorization: Bearer eyJhbGci..."
```

`curl` = ターミナルから HTTP リクエストを送るコマンド。ブラウザの代わりに API をテストするために使う。

**JWT トークンの構造**

```
eyJhbGci...  ← ヘッダー（Base64）: アルゴリズム情報
.
eyJzdWIi...  ← ペイロード（Base64）: ユーザー情報
.
FgqtJCsz...  ← 署名: 改ざん検知
```

ペイロードをデコードすると：
```json
{
  "sub": 1,                    ← ユーザーID
  "email": "test@example.com",
  "iat": 1774016477,           ← 発行日時（Unix時刻）
  "exp": 1774102877            ← 有効期限（24時間後）
}
```

**重要：** トークンは誰でもデコードできる。だからパスワードなどの秘密情報は入れない。改ざんしようとすると署名が一致しなくなるので検知できる。

---
