import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight1]',
})
export class Highlight1 {

  constructor(private el:ElementRef){}

  @HostListener('mouseenter') onMouseEnter(){
    this.el.nativeElement.style.backgroundColor = 'Yellow';
  }
    @HostListener('mouseleave') onMouseLeave(){
    this.el.nativeElement.style.backgroundColor = 'red';
  }
  
  }




