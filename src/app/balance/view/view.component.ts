import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BalanceService, BalanceDto } from '../balance.service';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-view',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    FormsModule,
    MatSelectModule,
    MatInputModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './view.component.html',
  styleUrls: ['./view.component.scss']
})
export class ViewComponent implements OnInit {
  balances: BalanceDto[] = [];
  loading = false;
  message = '';
  month = new Date().getMonth() + 1;
  year = new Date().getFullYear();

  monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July',    'August',   'September', 'October', 'November', 'December'
  ];

  constructor(private balanceService: BalanceService) {}

  ngOnInit(): void {
    this.fetchBalances();
  }

  fetchBalances(): void {
    this.loading = true;
    this.message = '';
    this.balances = [];

    this.balanceService.getBalances(this.month, this.year).subscribe({
      next: (data) => {
        this.balances = data;
        this.loading = false;
      },
      error: (err) => {
        this.message = 'Failed to fetch balances.';
        this.loading = false;
      }
    });
  }
}
