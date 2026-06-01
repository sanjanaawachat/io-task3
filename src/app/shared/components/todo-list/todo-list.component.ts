import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { MatDialog } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
  @Input() gettodolist!: Itodo[];
  @Output() emitremovetodo: EventEmitter<string> = new EventEmitter<string>();
  @Output() emitedittodo: EventEmitter<Itodo> = new EventEmitter<Itodo>();

  constructor(private _Matdialg:MatDialog) { }

  ngOnInit(): void {
  }
 onRemovetodobtn(id: string) {

  const dialogRef = this._Matdialg.open(GetConfirmComponent, {
    width: '400px',
    disableClose: true,
    data: 'Are you sure you want to delete this todo?'
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result === true) {
      this.emitremovetodo.emit(id);
    }
  });
}
  onEdittodo(todo: Itodo) {
    console.log(todo);
    this.emitedittodo.emit(todo);
  }
}
