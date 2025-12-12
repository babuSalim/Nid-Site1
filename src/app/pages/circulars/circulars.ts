import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CircularService } from '../../../services/circular.service';

@Component({
  selector: 'app-circulars',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './circulars.html',
  styleUrl: './circulars.css',
})
export class Circulars implements OnInit {
  circulars: any[] = [];
  constructor(private circularService: CircularService) {}
  ngOnInit(): void {
    console.log("Circular init called"); // check 1
    this.circularService.getCirculars().subscribe(data => {
      console.log("From API:", data); // check 2
      this.circulars = data;
    });
  }

}
