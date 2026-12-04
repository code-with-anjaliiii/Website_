import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-my-project',
  styleUrl: './my-project.css',
  templateUrl: './my-project.html',
})
export class MyProject implements OnInit {
  projects: any[] = [];
  showForm = false;
  isEdit = false;
  selectedProjectId: number | null = null;

  complete = 0;
  pending = 100;

  projectForm = new FormGroup({
    name: new FormControl('', [
      Validators.required
    ]),
    category: new FormControl('', [
      Validators.required
    ]),
    date: new FormControl('', [
      Validators.required
    ]),
    image: new FormControl(''),
    status: new FormControl('', [
      Validators.required
    ]),
    complete: new FormControl(0),
    pending: new FormControl(100),

  })


  editForm = new FormGroup({
    name: new FormControl(''),
    category: new FormControl(''),
    date: new FormControl(''),
    image: new FormControl(''),
    status: new FormControl(''),
    complete: new FormControl(0),
    pending: new FormControl(100),
  })

  ngOnInit(): void {
    this.loadProjects()
  }

  loadProjects() {
    this.projects = JSON.parse(localStorage.getItem('projects') || '[]');
  }


  saveProjects() {

    if (this.projectForm.invalid) {
      alert('Fields are required');
      return;
    }

    const complete = Number(this.projectForm.value.complete || 0);

    this.projectForm.patchValue({
      pending: 100 - complete
    });
    
    let user = JSON.parse(localStorage.getItem('loggedInUser') || 'null');
if (!user || !user.email) {
  alert('Please login first');
  return;
}

    let newProject = {
      ...this.projectForm.value,
      id: Date.now(),
      email: user.email
    };

    this.projects.push(newProject);

    localStorage.setItem('projects', JSON.stringify(this.projects));

    alert('Project Submitted!');

    this.projectForm.reset({
      complete: 0,
      pending: 100
    });
  }

  deleteProject(id: number) {
    if (confirm('Are you sure you want to delete?')) {
      this.projects = this.projects.filter((i: any) => i.id !== id);
      localStorage.setItem('projects', JSON.stringify(this.projects));
    }
  }

  editProject(item: any) {
    this.selectedProjectId = item.id;
    this.editForm.patchValue(item);
    this.isEdit = true;
    this.showForm = true;
  }

  updateFrom() {
    const complete = Number(this.editForm.value.complete || 0);
    this.editForm.patchValue({
      pending: 100 - complete
    });

    const index = this.projects.findIndex(
      (p: any) => p.id === this.selectedProjectId
    );

    if (index !== -1) {
      this.projects[index] = {
        ...this.projects[index],
        ...this.editForm.value
      };
    }

    localStorage.setItem('projects', JSON.stringify(this.projects));

    alert('Project Updated!');

    this.editForm.reset();
    this.selectedProjectId = null;
    this.isEdit = false;
    this.showForm = false;
  }

  closeForm() {
    this.showForm = false;
  }
}
