import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Profile } from './profile/profile';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet , Profile],
  template: '<app-profile></app-profile>'
})
export class App {
  protected readonly title = signal('task1');
}


