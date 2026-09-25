import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'never',
})
export class NeverPipe implements PipeTransform {
  transform(value: never, message = 'invalid value: '): never {
    throw new Error(message + value);
  }
}
