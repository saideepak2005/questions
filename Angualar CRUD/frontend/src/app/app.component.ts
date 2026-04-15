import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false
})
export class AppComponent implements OnInit {

  users: any[] = [];
  user = { name: '', email: '', phone: '' };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.getUsers();
  }

  // READ
  getUsers() {
    this.http.get<any[]>('http://localhost:3000/user')
      .subscribe(data => this.users = data);
  }

  // CREATE
  addUser() {
    this.http.post('http://localhost:3000/user', this.user)
      .subscribe(() => {
        this.getUsers();
        this.user = { name: '', email: '', phone: '' };
      });
  }

  // DELETE
  deleteUser(id: string) {
    this.http.delete(`http://localhost:3000/user/${id}`)
      .subscribe(() => this.getUsers());
  }

  // UPDATE
  editUser(u: any) {
    this.user = { ...u };
  }

  updateUser(id: string) {
    this.http.put(`http://localhost:3000/user/${id}`, this.user)
      .subscribe(() => {
        this.getUsers();
        this.user = { name: '', email: '', phone: '' };
      });
  }
}
