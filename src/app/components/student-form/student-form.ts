import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student.model';

// Custom validator: student must be at least 20 years old
function ageValidator(control: AbstractControl) {
  if (!control.value) return null;
  const birth = new Date(control.value);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age < 20 ? { underAge: true } : null;
}

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  id!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    public router: Router,
    private service: StudentService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      birthDate: ['', [Validators.required, ageValidator]]
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.isEdit = true;
      this.service.getById(this.id).subscribe({
        next: (s) => this.form.patchValue(s),
        error: (error) => {
          console.error('Error loading student:', error);
          alert('Failed to load student. Please try again.');
          this.router.navigate(['/']);
        }
      });
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    const formValue = this.form.value;
    if (this.isEdit) {
      const student: Student = { ...formValue, id: this.id };
      this.service.update(this.id, student).subscribe({
        next: () => this.router.navigate(['/']),
        error: (error) => {
          console.error('Error updating student:', error);
          alert('Failed to update student. Please try again.');
        }
      });
    } else {
      // Remove id field if it exists (shouldn't, but just in case)
      const { id, ...studentData } = formValue;
      this.service.create(studentData).subscribe({
        next: () => this.router.navigate(['/']),
        error: (error) => {
          console.error('Error creating student:', error);
          alert('Failed to create student. Please make sure json-server is running on port 3000.');
        }
      });
    }
  }
}
