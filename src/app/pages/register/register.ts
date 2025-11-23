import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { UserType } from '../../models';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  fullName: string = '';
  email: string = '';
  phone: string = '';
  role: string = 'FARMER';
  password: string = '';
  confirmPassword: string = '';
  agreeTerms: boolean = false;

  // UI state
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    // Redirect if already logged in
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/']);
    }
  }

  private getRoleAsUserType(): UserType {
    switch (this.role) {
      case 'OWNER':
        return UserType.MachineOwner;
      case 'AGENT':
        return UserType.Worker;
      case 'FARMER':
      default:
        return UserType.Farmer;
    }
  }

  private parseFullName(): { firstName: string; lastName: string } {
    const parts = this.fullName.trim().split(' ');
    if (parts.length >= 2) {
      return {
        firstName: parts[0],
        lastName: parts.slice(1).join(' ')
      };
    }
    return {
      firstName: this.fullName,
      lastName: ''
    };
  }

  onRegister(): void {
    this.errorMessage.set(null);
    this.successMessage.set(null);

    // Validation
    if (!this.fullName || !this.email || !this.phone || !this.password) {
      this.errorMessage.set('Please fill in all required fields');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage.set('Passwords do not match');
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage.set('Password must be at least 6 characters');
      return;
    }

    if (!this.agreeTerms) {
      this.errorMessage.set('Please agree to the terms and conditions');
      return;
    }

    const { firstName, lastName } = this.parseFullName();

    this.isLoading.set(true);

    this.authService.register({
      firstName,
      lastName,
      email: this.email,
      phoneNumber: this.phone,
      password: this.password,
      userType: this.getRoleAsUserType()
    }).subscribe({
      next: (user) => {
        this.isLoading.set(false);
        this.successMessage.set('Registration successful! Redirecting...');
        console.log('Registration successful:', user);
        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1500);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set(error.message || 'Registration failed. Please try again.');
        console.error('Registration error:', error);
      }
    });
  }
}
