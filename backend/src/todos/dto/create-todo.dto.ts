// ============================================
// STEP 2: 入力データの型を定義する（DTO）
// DTOとは「外から受け取るデータの形」を明示する専用クラス
// フロントから「Todo追加」する時に送るデータの型をここで定義する
// ============================================

// ※ Entity（todo.entity.ts）との違い:
//   Entity = データ全体の形（id, title, completed, createdAt）
//   DTO = 入力だけの形（idやcreatedAtはサーバーが自動付与するので不要）

export class CreateTodoDto {
  // ① title: 追加するTodoのタイトルを受け取る
  //    → ここにプロパティを書いてください（型は string）
title: string;
}
