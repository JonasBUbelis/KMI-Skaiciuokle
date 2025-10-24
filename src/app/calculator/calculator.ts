import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculator',
  imports: [FormsModule],
  templateUrl: './calculator.html',
  styleUrl: './calculator.css'
})
export class Calculator {
  public skX:number|null=null;
  public skY:number|null=null;
  public result="Įveskite skaičių ir paspauskite skaičiuoti";

  public calculate() {
    if (this.skX!=null && this.skY!=null){
      this.result="Jūsų KMI yra: "+(this.skX/Math.pow(this.skY/100, 2)).toFixed(2);
    }
  }

}
