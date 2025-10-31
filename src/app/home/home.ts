import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule,FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

   carName:string='';

   @Output() carAdded=new EventEmitter<string>();

   onSubmit(){
    this.carAdded.emit(this.carName)    
    this.carName='';
        
   }
}
