
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})

export class ProjectsComponent implements OnInit {
  constructor(private router: Router) { }
  projects: any[] = [];
  project: any = {};
  showForm = false;
  isEdit = false;
  searchText = '';

  ngOnInit() {
    this.loadProjects();
  }

  // Load Projects
  loadProjects() {
    this.projects = JSON.parse(localStorage.getItem('projects') || '[]');
  }

  // Save Projects
  saveProjects() {
    localStorage.setItem('projects', JSON.stringify(this.projects));
  }

  // Open Add Form
  openAddForm() {
  this.project = {
    name: '',
    category: '',
    date: '',
    image: '',
    description: '',
    status: 'Active',
    complete: 0,
    pending: 100
  };
  this.isEdit = false;
  this.showForm = true;
}

  // Add Project
  // addProject() {
  //   this.project.id = Date.now();
  //   this.projects.push(this.project);

  //   this.saveProjects();
  //   this.closeForm();
  // }
  addProject() {
  this.project.complete = Number(this.project.complete || 0);
  this.project.pending = 100 - this.project.complete;

  this.project.id = Date.now();
  this.projects.push({ ...this.project });
  this.saveProjects();
  this.closeForm();
}

  // Edit Project
  editProject(item: any) {
    this.project = { ...item };
    this.isEdit = true;
    this.showForm = true;
  }

  // Update Project
  // updateProject() {
  //   const index = this.projects.findIndex((p) => p.id === this.project.id);
  //   this.projects[index] = this.project;
  //   this.saveProjects();
  //   this.closeForm();
  // }
  updateProject() {
  this.project.complete = Number(this.project.complete || 0);
  this.project.pending = 100 - this.project.complete;

  const index = this.projects.findIndex((p) => p.id === this.project.id);
  if (index !== -1) {
    this.projects[index] = { ...this.project };
  }
  this.saveProjects();
  this.closeForm();
}

  // Delete Project
  deleteProject(id: number) {
    if (confirm('Are you sure you want to delete?')) {
      this.projects = this.projects.filter((p) => p.id !== id);
      this.saveProjects();
    }
  }

  // Search Project
  get filteredProjects() {
    return this.projects.filter((p) =>
      p.name?.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // Close Form
  closeForm() {
    this.showForm = false;
    this.project = {};
  }

  openChart() {
    this.router.navigate(['/admin/chart-builder']
    )};
}
