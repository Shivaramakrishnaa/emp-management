import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './employee-list.component.html',
  styleUrls: ['./employee-list.component.css']
})
export class EmployeeListComponent implements OnInit {

  employees: any[] = [];
  selectedEmployeeId: number | null = null;
  employee: any = {};
  employeeIdInput!: number;

  loadEmployees() {
  this.employeeService.getAllEmployees().subscribe({
    next: (data) => {
      console.log('Employees from backend:', data);
      this.employees = data;

      
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error('API error:', err);
    }
  });
}

  constructor(
  private employeeService: EmployeeService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
  console.log('ngOnInit CALLED');
  this.loadEmployees();
  }

  currentAction: 'NONE' | 'ADD' | 'UPDATE' | 'DELETE' | 'GET' = 'NONE';

  showAdd() {
  this.currentAction = 'ADD';
}

showUpdate() {
  this.currentAction = 'UPDATE';
}

showDelete() {
  this.currentAction = 'DELETE';
}

showGet() {
  this.currentAction = 'GET';
}

addEmployee() {
  const newEmployee = { ...this.employee }; 
  delete newEmployee.id;                    

  this.employeeService.createEmployee(newEmployee).subscribe({
    next: () => {
      this.loadEmployees();
      this.currentAction = 'NONE';
      this.employee = {};
    },
    error: err => console.error(err)
  });
}

updateEmployee() {
  this.employeeService.updateEmployee(this.employee.id, this.employee)
    .subscribe(() => {
      this.loadEmployees();
      this.currentAction = 'NONE';
      this.employee = {};
    });
}

deleteEmployee() {
  this.employeeService.deleteEmployee(this.employeeIdInput).subscribe(() => {
    this.loadEmployees();
    this.currentAction = 'NONE';
    this.employeeIdInput = 0;
  });
}


getEmployeeById() {
  this.employeeService.getEmployeeById(this.employeeIdInput)
    .subscribe(data => this.employee = data);
}
}
