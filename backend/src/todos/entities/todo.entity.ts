// ============================================
// Todo の「設計図」= Entity（TypeORM 用）
// このクラスが PostgreSQL の todo テーブルと対応する
// ============================================

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('todo') // テーブル名（省略時はクラス名の小文字）
export class Todo {
  @PrimaryGeneratedColumn() // 自動採番の主キー
  id: number;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'boolean', default: false })
  completed: boolean;

  @CreateDateColumn() // 作成日時を自動で設定
  createdAt: Date;
}
