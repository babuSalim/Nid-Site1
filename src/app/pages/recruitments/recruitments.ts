import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RecruitmentService } from '../../../services/recruitment.service';

@Component({
  selector: 'app-recruitments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recruitments.html',
  styleUrl: './recruitments.css',
})
export class Recruitments implements OnInit{
  recruitments: any[] = [];
    constructor(private recruitmentService: RecruitmentService) {}
    ngOnInit(): void {
      console.log("Circular init called"); // check 1
      this.recruitmentService.getRecruitments().subscribe(data => {
        console.log("From API:", data); // check 2
        this.recruitments = data;
      });
    }

}
