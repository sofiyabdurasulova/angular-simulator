import { Component } from '@angular/core';
import { Color } from '../enums/color'; 
import {
  calc,
  uploadStatus,
  textFormat,
  user,
  formatText,
  removeSymbol,
  users,
  adults,
} from './training';
import type { UploadStatus, TextFormat, IUser, IUserInfo } from './training';

console.log(calc(67, 67));
console.log(uploadStatus);
console.log(textFormat);
console.log(
  `Меня зовут ${user.name}, мне ${user.age} лет, я живу в городе ${user.city}, страна ${user.country}.`,
);
console.log(formatText(' HELLO WORLD', 'lowercase'));
console.log(removeSymbol('Hello World', 'o'));
console.log(users);
console.log(adults);

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  companyLogo: string = '/images/fon-logo.png';
  companyName: string = 'Р У М Т И Б Е Т';

  constructor() {
    this.saveLastVisit();
    this.saveVisitsCount();
  }

  
  saveVisitsCount() {
    const savedVisitsCount = localStorage.getItem('visitsCount');
    console.log('saveVisitsCount', savedVisitsCount);
    let count = 0;
    if (savedVisitsCount) {
    count = Number(savedVisitsCount)+ 1;
    } else {
      count ++;
    }
    localStorage.setItem('visitsCount', count.toString());
  }

  saveLastVisit() {
    const currentDate = new Date();
    localStorage.setItem('lastVisit', currentDate.toISOString());
  }
}
function isPrimaryColor (color: Color): boolean {
  return color === Color.RED || color === Color.GREEN || color === Color.BLUE;
}
isPrimaryColor(Color.RED); // true
isPrimaryColor(Color.GREEN); // true
isPrimaryColor(Color.BLUE); // true

function 
export class AppComponent {}
