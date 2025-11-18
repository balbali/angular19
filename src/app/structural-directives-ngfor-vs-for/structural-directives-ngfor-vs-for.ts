import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-structural-directives-ngfor-vs-for',
  imports: [CommonModule, FormsModule],
  templateUrl: './structural-directives-ngfor-vs-for.html',
  styleUrl: './structural-directives-ngfor-vs-for.scss',
})
export class StructuralDirectivesNgforVsFor {
  employees: any[] = [
    {
      id: 1,
      empName: 'John Doe',
      position: 'Software Engineer',
      empEmail: 'john.doe@example.com',
      empDepartment: 'Development',
    },
    {
      id: 2,
      empName: 'Jane Smith',
      position: 'Project Manager',
      empEmail: 'jane.smith@example.com',
      empDepartment: 'Management',
    },
    {
      id: 3,
      empName: 'Michael Johnson',
      position: 'UX Designer',
      empEmail: 'michael.johnson@example.com',
      empDepartment: 'Design',
    },
  ];
  companyList: string[] = ['Google', 'Apple', 'Microsoft', 'Amazon', 'Facebook'];
  //companyList: string[] = [];
}
