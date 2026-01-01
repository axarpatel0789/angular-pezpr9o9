import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FilterPipe } from '../filter.pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  standalone: true,
  imports: [CommonModule, FilterPipe, FormsModule],
  styleUrls: ['./user-list.component.css'],
})
export class UserListComponent implements OnInit {
  constructor() {}

  serchText: any;
  userDetails = [
    { id: 1, name: 'Akash', email: 'akash@gmail.com' },
    { id: 2, name: 'Sam', email: 'sam@gmail.com' },
    { id: 3, name: 'Axar', email: 'axar@gmail.com' },
    { id: 4, name: 'Rohit', email: 'rohit@gmail.com' },
  ];
  ngOnInit() {}
}
