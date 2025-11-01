import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  isVisible = false;
  email = 'xaritona12@gmail.com';
  github = 'https://github.com/Programmer-M1shka';

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const element = document.getElementById('contact');
    if (element) {
      const rect = element.getBoundingClientRect();
      this.isVisible = rect.top < window.innerHeight * 0.75;
    }
  }

  sendEmail() {
    window.location.href = `mailto:${this.email}`;
  }

  openGithub() {
    window.open(this.github, '_blank');
  }

  openLinkedin() {
  window.open('https://www.linkedin.com/in/misho777/', '_blank');
}



}