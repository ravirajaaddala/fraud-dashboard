import { Component, OnInit } from '@angular/core';
import { FraudService } from '../../services/fraud.service';
import { FraudUserSummary } from '../../models/fraud-user-summary.model';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-fraud-dashboard',
  templateUrl: './fraud-dashboard.component.html',
  styleUrls: ['./fraud-dashboard.component.scss'],
  standalone: true,
  imports: [NgClass, NgFor, NgIf, FormsModule]
})
export class FraudDashboardComponent implements OnInit {
  flaggedUsers: FraudUserSummary[] = [];
  editingUser: string | null = null;

  constructor(private fraudService: FraudService) {}

  ngOnInit(): void {
    this.loadFlaggedUsers();
  }

  loadFlaggedUsers(): void {
    console.log('FraudDashboardComponent.ngOnInit -> subscribing to getFlaggedUsers');
    this.fraudService.getFlaggedUsers().subscribe({
      next: (data) => {
        console.log('FraudDashboardComponent: data received', data);
        // Ensure each user has a notes field
        this.flaggedUsers = data.map(user => ({
          ...user,
          notes: user.notes || ''
        }));
        console.log('FraudDashboardComponent: processed users with notes:', this.flaggedUsers);
      },
      error: (err) => {
        console.error('FraudDashboardComponent: error fetching flagged users', err);
      }
    });
  }

  startEditing(userId: string): void {
    this.editingUser = userId;
  }

  updateNotes(user: FraudUserSummary): void {
    if (!user.notes?.trim()) return;
    
    this.fraudService.updateUserNotes(user.userId, user.notes).subscribe({
      next: (updatedUser) => {
        console.log('Notes updated successfully', updatedUser);
        this.editingUser = null;
        // Refresh the list to show latest data
        this.loadFlaggedUsers();
      },
      error: (error) => {
        console.error('Error updating notes:', error);
        // You might want to add error handling UI here
      }
    });
  }
}