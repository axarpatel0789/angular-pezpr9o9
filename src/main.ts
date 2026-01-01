import 'zone.js/dist/zone';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { bootstrapApplication } from '@angular/platform-browser';

import { Wrapper } from './components/test.component';
import { Dummy } from './components/dummy.component';
import { UserListComponent } from './user-list/user-list.component';

@Component({
  selector: 'my-app',
  standalone: true,
  imports: [CommonModule, Wrapper, Dummy, UserListComponent],
  template: `
  <app-user-list></app-user-list>
    <my-wrapper name="wrapper-1">
      <h2>1</h2>
      <my-wrapper name="wrapper-1-2">
        <h2>2</h2>
        <my-dummy name="dummy wrapper in wrapper"></my-dummy>
      </my-wrapper>
    </my-wrapper>
    <my-wrapper name="wrapper-3">
      <h2>Wrapper</h2>
      <my-dummy name="dummy in wrapper" [initial]="123"></my-dummy>
    </my-wrapper>
    <my-dummy name="dummy outside"></my-dummy>
  `,
})
export class App {}

bootstrapApplication(App);
