import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FileUploadComponent } from './file-upload.component';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { UploadService } from '../file-upload.service';
import { provideHttpClient } from '@angular/common/http';

describe('FileUploadComponent', () => {
  let fixture: ComponentFixture<FileUploadComponent>;
  let component: FileUploadComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [FileUploadComponent],
      providers: [
        provideHttpClientTesting(),
        provideHttpClient(),
        UploadService
      ]
    });
    fixture = TestBed.createComponent(FileUploadComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
