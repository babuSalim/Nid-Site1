import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TenderService } from '../../../services/tender.services';

@Component({
  selector: 'app-tender-notices',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tender-notices.html',
  styleUrl: './tender-notices.css',
})
export class TenderNotices implements OnInit{
  tenders: any[] = [];
  
    constructor(private tenderService: TenderService) {}
  
    ngOnInit(): void {
      console.log("Tender init called"); // check 1
      this.tenderService.getTenders().subscribe(data => {
        console.log("From API:", data); // check 2
        this.tenders = data;
      });
    }

}
