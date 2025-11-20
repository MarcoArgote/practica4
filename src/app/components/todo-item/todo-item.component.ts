import { Component, Input } from '@angular/core';
import { Todo } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-item',
  templateUrl: './todo-item.component.html',
  styleUrls: ['./todo-item.component.css']
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  isEditing = false;
  editTitle = '';

  constructor(private todoService: TodoService) { }

  toggleComplete(): void {
    this.todoService.toggleTodo(this.todo.id);
  }

  startEdit(): void {
    this.isEditing = true;
    this.editTitle = this.todo.title;
  }

  saveEdit(): void {
    if (this.editTitle.trim()) {
      this.todoService.updateTodo(this.todo.id, this.editTitle);
    }
    this.cancelEdit();
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.editTitle = '';
  }

  deleteTodo(): void {
    if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
      this.todoService.deleteTodo(this.todo.id);
    }
  }
}