import { Component, OnInit } from '@angular/core';
import { Iinfo } from '../models/product';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  productName : string= 'OPPO f19'
  productId : string = 'D-123'
  info : Iinfo = {
    fname : 'Jhon',
    lname: 'Doe',
    nativePlace : 'Hydrabad',
    profile:'Angular Developer'
  }
  isProductAvailable! : boolean 
  constructor() { }
  isDesable : boolean = true
  ngOnInit(): void {
    this.isProductAvailable = Math.random() > 0.5 ? true : false
    setTimeout(():void => {
      this.isDesable = false
    }, 4000);
  }
  msg : string = 'Irshad'
  onKeyUp(eve : Event):void{
    let val = (eve.target) as HTMLInputElement
    console.log(val.value)
  }
  msgToShow : string = `<strong>It Show from element tag</strong>`
}
