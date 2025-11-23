import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // <-- Import FormsModule
import { Router, RouterModule } from '@angular/router'; // <-- Import Router and RouterModule

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    FormsModule,     // <-- Add here
    RouterModule   // <-- Add here for routerLink
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  searchQuery: string = '';

  constructor(private router: Router) {}

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/search'], { queryParams: { q: this.searchQuery } });
    }
  }
}
