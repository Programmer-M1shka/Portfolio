import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  category: string;
  icon?: string;
  iconText?: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent implements OnInit {
  isVisible = false;

  skills: Skill[] = [
    // Frontend
    { name: 'HTML5', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS3', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'JavaScript', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'TypeScript', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
    { name: 'Angular 18', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg' },
    { name: 'Bootstrap', category: 'Frontend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },

    // Backend
    { name: 'C#', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg' },
    { name: 'Entity Framework', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg' },
    { name: 'JWT', category: 'Backend', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/jsonwebtokens.svg' },
    { name: 'SMTP', category: 'Backend', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/maildotru.svg' },
    { name: 'ASP.NET', category: 'Backend', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original-wordmark.svg' },
    { name: 'API', category: 'Backend', icon: 'https://www.pikpng.com/pngl/b/200-2005193_api-api-logo-transparent-clipart.png' },

    // Databases
    { name: 'SQL', category: 'Databases', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg' },
    { name: 'MySQL', category: 'Databases', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },

    // Other Tools
    { name: 'Git', category: 'Tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'Visual Studio', category: 'Tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualstudio/visualstudio-plain.svg' },
    { name: 'VS Code', category: 'Tools', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },

    // Soft Skills
    { name: 'Problem-solving', category: 'Soft', iconText: '💡' },
    { name: 'Teamwork', category: 'Soft', iconText: '🤝' },
    { name: 'Adaptability', category: 'Soft', iconText: '🔄' },
    { name: 'Communication', category: 'Soft', iconText: '💬' },

    // Languages
    { name: 'English (B2)', category: 'Languages', iconText: '🇬🇧' },
    { name: 'Georgian (Native)', category: 'Languages', iconText: '🇬🇪' }
  ];

  frontendSkills: Skill[] = [];
  backendSkills: Skill[] = [];
  databaseSkills: Skill[] = [];
  toolsSkills: Skill[] = [];
  softSkills: Skill[] = [];
  languageSkills: Skill[] = [];

  ngOnInit() {
    this.frontendSkills = this.skills.filter(s => s.category === 'Frontend');
    this.backendSkills = this.skills.filter(s => s.category === 'Backend');
    this.databaseSkills = this.skills.filter(s => s.category === 'Databases');
    this.toolsSkills = this.skills.filter(s => s.category === 'Tools');
    this.softSkills = this.skills.filter(s => s.category === 'Soft');
    this.languageSkills = this.skills.filter(s => s.category === 'Languages');
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const element = document.getElementById('skills');
    if (element) {
      const rect = element.getBoundingClientRect();
      this.isVisible = rect.top < window.innerHeight * 0.75;
    }
  }
}