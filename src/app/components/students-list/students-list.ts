import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';
import { Subscription, filter } from 'rxjs';

@Component({
  selector: 'app-students-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './students-list.html',
  styleUrl: './students-list.css'
})
export class StudentsListComponent implements OnInit, OnDestroy {
  students: Student[] = [];
  private subscriptions: Subscription[] = [];

  constructor(private service: StudentService, private router: Router) {}

  ngOnInit(): void {
    this.loadStudents();
    
    // Refresh list when navigating back to this component
    const routerSub = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        // Only refresh if we're on the root path (students list)
        if (event.url === '/' || event.urlAfterRedirects === '/') {
          this.loadStudents();
        }
      });
    this.subscriptions.push(routerSub);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  private loadStudents(): void {
    const sub = this.service.getAll().subscribe({
      next: (data) => this.students = data,
      error: (error) => {
        console.error('Error loading students:', error);
        alert('Failed to load students. Please make sure json-server is running on port 3000.');
      }
    });
    this.subscriptions.push(sub);
  }

  editStudent(id: number) {
    this.router.navigate(['/edit', id]);
  }

  deleteStudent(id: number) {
    if (confirm('Delete this student?')) {
      this.service.delete(id).subscribe({
        next: () => this.loadStudents(),
        error: (error) => {
          console.error('Error deleting student:', error);
          alert('Failed to delete student. Please try again.');
        }
      });
    }
  }

  addStudent() {
    this.router.navigate(['/add']);
  }
}
