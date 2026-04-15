import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false
})
export class AppComponent implements OnInit {

  user: any = {
    name: '',
    email: '',
    phone: ''
  };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get('http://localhost:3000/user')
      .subscribe((data: any) => {
        this.user = data;
      });
  }

  updateProfile() {
    this.http.put('http://localhost:3000/user', this.user)
      .subscribe(() => {
        alert("Updated Successfully!");
      });
  }
}
