import { Component, OnInit } from '@angular/core';
import { Task } from '../task';
import { Tasks } from '../tasks';

@Component({
  selector: 'app-archive',
  imports: [],
  templateUrl: './archive.html',
  styleUrl: './archive.css',
})
export class Archive implements OnInit {
  public tasks: Task[] = [];

  constructor(private taskService: Tasks) {}

  ngOnInit(): void {
    this.taskService.index(true).subscribe((tasks) => {
      this.tasks = tasks;
    })
  }

  delete(task: Task): void {
    if (!confirm('Are you sure?')) {
      return;
    }

    this.taskService.delete(task).subscribe(() =>{
      this.ngOnInit();
    })
  }
}
