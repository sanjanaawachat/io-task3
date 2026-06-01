import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../models/Itodo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit ,OnChanges{
  isInEditMode:boolean=false;
  @Input()geteditdata!:Itodo;
  @ViewChild('todoItem') todoItem!: ElementRef;
  @ViewChild('isCompleted') isCompleted!: ElementRef;
  @Output() emitnewtodoObj: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emitedittodoObj: EventEmitter<Itodo> = new EventEmitter<Itodo>();
  @Output() emitupdatetodoObj: EventEmitter<Itodo> = new EventEmitter<Itodo>();

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
if (!!changes['geteditdata'].currentValue) {
      this.todoItem.nativeElement.value=this.geteditdata.todoItem,
     this.isCompleted.nativeElement.value=this.geteditdata.isCompleted,
     this.isInEditMode=true;
}
  }

  ngOnInit(): void {
  }
  onaddtodo() {
    let todoObj: Itodo = {
      id: Date.now().toString(),
      todoItem: this.todoItem.nativeElement.value,
      isCompleted: this.isCompleted.nativeElement.value
    }
    console.log(todoObj);
    this.emitnewtodoObj.emit(todoObj);
     this.todoItem.nativeElement.value='',
 this.isCompleted.nativeElement.value=''
  }

onupdatetodo(){
  let updatedObj:Itodo={
         id: this.geteditdata.id,
      todoItem: this.todoItem.nativeElement.value,
      isCompleted: this.isCompleted.nativeElement.value
  }
  console.log(updatedObj);
  this.emitupdatetodoObj.emit(updatedObj);
  this.isInEditMode=false;
  this.todoItem.nativeElement.value='',
  this.isCompleted.nativeElement.value=''
}
  
}
