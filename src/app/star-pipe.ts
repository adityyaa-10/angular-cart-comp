import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'starrating',
  standalone: true,
})
export class StarPipe implements PipeTransform {
  transform(rating: number): string {
    if (rating >= 4.5) {
      return '⭐⭐⭐⭐⭐';
    } else if (rating >= 3.5) {
      return '⭐⭐⭐⭐';
    } else if (rating >= 2.5) {
      return '⭐⭐⭐';
    } else if (rating >= 1.5) {
      return '⭐⭐';
    } else {
      return '⭐';
    }
  }
}
