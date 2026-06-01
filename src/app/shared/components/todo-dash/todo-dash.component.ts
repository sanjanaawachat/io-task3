import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo-dash',
  templateUrl: './todo-dash.component.html',
  styleUrls: ['./todo-dash.component.scss']
})
export class TodoDashComponent implements OnInit {
  editdata!:Itodo;
todoArr:Itodo[]= [
  {
    id: '1',
    todoItem: 'Learn Angular',
    isCompleted: false
  },
  {
    id: '2',
    todoItem: 'Practice TypeScript',
    isCompleted: false
  },
  {
    id: '3',
    todoItem: 'Create Todo Dashboard',
    isCompleted: false
  },
  {
    id: '4',
    todoItem: 'Add Edit Feature',
    isCompleted: false
  },
  {
    id: '5',
    todoItem: 'Add Delete Feature',
    isCompleted: false
  }
];
  constructor(private _snackbar:MatSnackBar) { }

  ngOnInit(): void {
  }
newtodoObj(todo:Itodo){
this.todoArr.unshift(todo);
this._snackbar.open(`the msg is ${todo.id} added successfully!!!!!!!!!`,'close',{
  duration:4000
});

}

onremovetodo(removeId:string){
let getIndex= this.todoArr.findIndex(t=>t.id===removeId);
this.todoArr.splice(getIndex,1);
this._snackbar.open(`the msg is ${removeId} remove successfully!!!!!!!!!`,'close',{
  duration:4000
});
}

onedittodo(todo:Itodo){
this.editdata=todo;
}
onupdatetodo(updatedObj:Itodo)
{
  let getIndex=this.todoArr.findIndex(t=>t.id===updatedObj.id);
  this.todoArr[getIndex]=updatedObj;

  this._snackbar.open(`the msg is ${updatedObj.todoItem} updated successfully!!!!!!!!!`,'close',{
  duration:4000
});

}
}
