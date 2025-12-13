import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NoticeService } from '../../../services/notice.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notice-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './notice-add.html',
  styleUrl: './notice-add.css',
})
export class NoticeAdd {
noticeForm: FormGroup;

  constructor(private fb: FormBuilder, private noticeService: NoticeService) {
    this.noticeForm = this.fb.group({
      title: [''],
      description: [''],
      //posted_on: [''],
      notice_type: ['notice'],
      pdf: [null]
    });
  }
  onFileChange(event: any) {
    const file = event.target.files[0];
    this.noticeForm.patchValue({ pdf: file });
  }
  submitForm() {
    const formData = new FormData();
    formData.append("title", this.noticeForm.value.title);
    formData.append("description", this.noticeForm.value.description);
    //formData.append("posted_on", this.noticeForm.value.posted_on);
    formData.append("notice_type", this.noticeForm.value.notice_type);
    formData.append("pdf", this.noticeForm.value.pdf);

    this.noticeService.addNotice(formData).subscribe(result => {
      alert("Notice added successfully!");
      this.noticeForm.reset();
    });
  }
}
