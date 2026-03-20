import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodosService } from './todos.service';
import { TodosController } from './todos.controller';
import { Todo } from './entities/todo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Todo])], // Todo 用のリポジトリを利用可能に
  controllers: [TodosController],
  providers: [TodosService],
})
export class TodosModule {}
