import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'objectUrl',
  standalone: true,
})
export class ObjectUrlPipe implements PipeTransform {
  private objectUrls: string[] = [];

  transform(file: File): string {
    const url = URL.createObjectURL(file);
    this.objectUrls.push(url);
    return url;
  }

  ngOnDestroy() {
    // Clean up object URLs when the pipe is destroyed
    this.objectUrls.forEach((url) => URL.revokeObjectURL(url));
  }
}
