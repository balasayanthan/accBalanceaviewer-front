import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { UploadService } from '../file-upload.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@Component({
  standalone: true,
  selector: 'app-file-upload.component',
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './file-upload.component.html',
  styleUrl: './file-upload.component.scss'
})
export class FileUploadComponent {
  selectedFile: File | null = null;
  month: number = new Date().getMonth() + 1;
  year: number = new Date().getFullYear();
  message = '';
  loading = false;

  constructor(private uploadService: UploadService) {}

  selectedFileName = '';

  onFileChange(evt: Event) {
    const input = evt.target as HTMLInputElement;
    if (input.files?.length) {
      this.selectedFileName = input.files[0].name;
      this.selectedFile = input.files?.[0] ?? null;
    }
  }

  upload(): void {
    if (!this.selectedFile) {
      this.message = 'Please select a file.';
      return;
    }

    this.loading = true;
    this.message = '';

    this.uploadService.uploadBalance(this.selectedFile, this.month, this.year)
      .subscribe({
        next: () => {
          this.message = 'Upload successful!';
          this.selectedFile = null;
          this.selectedFileName = '';
          this.loading = false;
        },
        error: (err) => {
          this.message = `Upload failed: ${err.error?.message || err.statusText}`;
          this.loading = false;
        }
      });
  }
}
