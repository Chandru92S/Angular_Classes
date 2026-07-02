import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
})
export class ReversePipe implements PipeTransform {
  transform(value: string): string {// Hello H e l l o o l l e H olleH
    return String(value).split('').reverse().join('');
  }

  Count(value: string): string {
    return String(value).length.toString();
  }
 
}
