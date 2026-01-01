import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
  standalone: true,
})
export class FilterPipe implements PipeTransform {
  transform(value: any, args?: any): any {
    if (!value || !args) {
      return value;
    }

    return value.filter(
      (val: any) =>
        val.id.toString().includes(args.toLowerCase()) ||
        val.name.toLowerCase().includes(args.toLowerCase()) ||
        val.email.toLowerCase().includes(args.toLowerCase())
    );
  }
}
