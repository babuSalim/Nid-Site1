
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoticeService } from '../../../services/notice.service';

@Component({
  selector: 'app-notice-board',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notice-board.html',
  styleUrls: ['./notice-board.css'],
})

export class NoticeBoard implements OnInit 
{

  notices: any[] = [];

  constructor(private noticeService: NoticeService) {}

  ngOnInit(): void {
    console.log("NoticeBoard init called"); // check 1
    this.noticeService.getNotices().subscribe(data => {
      console.log("From API:", data); // check 2
      this.notices = data;
    });
  }
}
