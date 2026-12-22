# food-log-api 食物紀錄 API

[food-log](https://github.com/TC-Wei/food-log) 的後端，用 Node.js 和 Express 寫的 REST API，資料存在 SQLite 資料庫。

## API

| 方法 | 路徑 | 說明 | 成功 | 失敗 |
|---|---|---|---|---|
| GET | `/foods` | 取得全部資料 | 200 | — |
| POST | `/foods` | 新增一筆，body 傳 `date`、`name`、`meal` | 201，回傳新增的那筆（含 id） | 400：沒有 `name` |
| DELETE | `/foods/:id` | 刪除指定 id 的那筆 | 200 | 404：找不到這個 id |
| DELETE | `/foods` | 刪除全部 | 200 | — |

## 功能

### 資料庫（SQLite）

- 使用 Node.js 內建的 `node:sqlite`，資料存在 `foods.db`，重開伺服器資料仍在
- SQL 的值一律用 `?` 佔位，不把使用者輸入直接拼進 SQL，避免 SQL injection
- id 由資料庫自動產生，新增後用 `lastInsertRowid` 取得並回傳給前端
- 刪除時用 `changes` 判斷有沒有刪到資料，沒刪到回 404

### 其他

- 使用 `cors` 套件，讓前端（Vite 開發伺服器）可以呼叫這支 API
- 不存在的路徑回 404

## 技術棧

Node.js、Express 5、SQLite（node:sqlite）、cors

## 本機執行

需要 Node.js 22.5 以上（使用內建的 `node:sqlite`）。

```bash
npm install
```

第一次執行前，先建立資料庫和資料表（`foods.db` 不會上傳到 GitHub）：

```bash
sqlite3 foods.db "CREATE TABLE foods (id INTEGER PRIMARY KEY, name TEXT NOT NULL, meal TEXT NOT NULL, date TEXT NOT NULL);"
```

啟動伺服器（http://localhost:3000）：

```bash
npm run dev
```

## 說明

練習用作品，重點在 REST API 的設計、HTTP 狀態碼，以及用 SQL 存取資料庫。

## 未實作

- 尚未部署，目前只能在本機執行
- 編輯資料（PUT）
- 後端只檢查 `name`，沒有檢查 `date`、`meal` 的格式
- 啟動時自動建立資料表
