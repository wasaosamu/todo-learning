// ============================================
// Todo の処理ロジック（Service）
// TypeORM の Repository を使って PostgreSQL に保存・取得する
// ============================================

import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './entities/todo.entity';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepository: Repository<Todo>,
  ) {}

  findAll() {
    return this.todoRepository.find({ order: { id: 'ASC' } });
  }

  async findOne(id: number) {
    const todo = await this.todoRepository.findOne({ where: { id } });
    if (!todo) throw new NotFoundException(`Todo #${id} が見つかりません`);
    return todo;
  }

  create(createTodoDto: CreateTodoDto) {
    const todo = this.todoRepository.create({
      title: createTodoDto.title,
      completed: false,
    });
    return this.todoRepository.save(todo);
  }

  async update(id: number, updateTodoDto: UpdateTodoDto) {
    const todo = await this.findOne(id); // 見つからなければ findOne が 404 を投げる
    if (updateTodoDto.title !== undefined) todo.title = updateTodoDto.title;
    if (updateTodoDto.completed !== undefined) todo.completed = updateTodoDto.completed;
    return this.todoRepository.save(todo);
  }

  async remove(id: number) {
    const result = await this.todoRepository.delete(id);
    if (result.affected === 0) throw new NotFoundException(`Todo #${id} が見つかりません`);
  }
}
