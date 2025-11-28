import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numberAbbreviation'
})
export class NumberAbbreviationPipe implements PipeTransform {
  transform(value: number, symbol: string = 'FCFA'): string {
    if (value === null || value === undefined) {
      return '';
    }

    let formattedValue: string;

    if (value >= 1_000_000) {
      formattedValue = (value / 1_000_000).toFixed(1) + 'M'; // Ex : 2.5M
    } else if (value >= 1_000) {
      formattedValue = (value / 1_000).toFixed(1) + 'K'; // Ex : 2.5K
    } else {
      formattedValue = value.toString(); // Ex : 999
    }

    // Ajouter le symbole monétaire à la fin
    return `${formattedValue} ${symbol}`;
  }
}
