import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MachineService } from '../../services/machine.service';
import { ReviewService } from '../../services/review.service';
import { AuthService } from '../../services/auth.service';
import { MachineDetail, Review, MachineType, getMachineTypeName } from '../../models';

@Component({
  selector: 'app-machine-details',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './machine-details.html',
  styleUrl: './machine-details.css'
})
export class MachineDetailsComponent implements OnInit {
  // Data
  machine = signal<MachineDetail | null>(null);
  reviews = signal<Review[]>([]);

  // UI State
  isLoading = signal(true);
  errorMessage = signal<string | null>(null);
  selectedImage = signal(0);

  // Booking form
  startDate = '';
  endDate = '';
  includeOperator = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private machineService: MachineService,
    private reviewService: ReviewService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadMachine(id);
      this.loadReviews(id);
    } else {
      this.router.navigate(['/machines']);
    }
  }

  loadMachine(id: string): void {
    this.isLoading.set(true);
    this.machineService.getDetails(id).subscribe({
      next: (machine) => {
        this.machine.set(machine);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading machine:', error);
        this.errorMessage.set('Failed to load machine details.');
        this.isLoading.set(false);
        // Load sample data
        this.loadSampleMachine(id);
      }
    });
  }

  loadReviews(machineId: string): void {
    this.reviewService.getByMachine(machineId).subscribe({
      next: (reviews) => {
        this.reviews.set(reviews);
      },
      error: () => {
        // Load sample reviews
        this.loadSampleReviews();
      }
    });
  }

  private loadSampleMachine(id: string): void {
    const sampleMachine: MachineDetail = {
      id: id,
      ownerId: 'owner1',
      ownerName: 'Ranjith Fernando',
      ownerPhone: '+94 77 123 4567',
      name: 'John Deere 5050D Tractor',
      description: 'This powerful 50HP John Deere tractor is perfect for all your farming needs. Well-maintained and regularly serviced, it comes with a skilled operator who has over 10 years of experience in paddy field operations. The tractor is equipped with modern features and can handle various agricultural tasks including ploughing, harrowing, and transportation.',
      machineType: MachineType.Tractor,
      status: 'Available' as any,
      verificationStatus: 'Approved' as any,
      hourlyRate: 2500,
      dailyRate: 15000,
      perAcreRate: 5000,
      location: 'Anuradhapura',
      district: 'Anuradhapura',
      city: 'Anuradhapura',
      brand: 'John Deere',
      model: '5050D',
      yearOfManufacture: 2020,
      condition: 'Excellent',
      hasOperator: true,
      operatorChargePerHour: 500,
      primaryImageUrl: 'https://images.unsplash.com/photo-1605338803155-3247c96e12c8?w=800',
      averageRating: 4.8,
      totalReviews: 24,
      createdAt: new Date(),
      images: [
        { id: '1', machineId: id, imageUrl: 'https://images.unsplash.com/photo-1605338803155-3247c96e12c8?w=800', isPrimary: true, displayOrder: 1 },
        { id: '2', machineId: id, imageUrl: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=800', isPrimary: false, displayOrder: 2 },
        { id: '3', machineId: id, imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800', isPrimary: false, displayOrder: 3 }
      ],
      availabilities: [],
      questionAnswers: [
        { id: '1', machineId: id, questionId: 'q1', question: 'Is insurance included?', answer: 'Yes, basic insurance is included' },
        { id: '2', machineId: id, questionId: 'q2', question: 'Fuel responsibility', answer: 'Fuel is provided by the renter' }
      ]
    };

    this.machine.set(sampleMachine);
    this.isLoading.set(false);
  }

  private loadSampleReviews(): void {
    const sampleReviews: Review[] = [
      {
        id: '1',
        bookingId: 'b1',
        reviewerId: 'r1',
        reviewerName: 'Kamal Perera',
        machineId: '1',
        machineName: 'John Deere 5050D',
        machineRating: 5,
        ownerRating: 5,
        machineReviewText: 'Excellent tractor! Very well maintained and the operator was very professional. Completed my paddy field work in record time.',
        createdAt: new Date('2024-01-15')
      },
      {
        id: '2',
        bookingId: 'b2',
        reviewerId: 'r2',
        reviewerName: 'Sunil Bandara',
        machineId: '1',
        machineName: 'John Deere 5050D',
        machineRating: 4,
        ownerRating: 5,
        machineReviewText: 'Good service overall. The owner was very responsive and the machine worked well. Would recommend.',
        createdAt: new Date('2024-01-10')
      },
      {
        id: '3',
        bookingId: 'b3',
        reviewerId: 'r3',
        reviewerName: 'Nimal Silva',
        machineId: '1',
        machineName: 'John Deere 5050D',
        machineRating: 5,
        ownerRating: 4,
        machineReviewText: 'Best tractor rental experience in Anuradhapura. Fair pricing and great quality.',
        createdAt: new Date('2024-01-05')
      }
    ];

    this.reviews.set(sampleReviews);
  }

  selectImage(index: number): void {
    this.selectedImage.set(index);
  }

  getMachineTypeName(type: MachineType): string {
    return getMachineTypeName(type);
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 0
    }).format(price);
  }

  getRatingStars(rating: number): number[] {
    return Array(5).fill(0).map((_, i) => i < Math.round(rating) ? 1 : 0);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  onBook(): void {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
      return;
    }

    // Navigate to booking page or show booking modal
    console.log('Booking:', {
      machineId: this.machine()?.id,
      startDate: this.startDate,
      endDate: this.endDate,
      includeOperator: this.includeOperator
    });

    alert('Booking feature coming soon! Please contact the owner directly for now.');
  }

  contactOwner(): void {
    const machine = this.machine();
    if (machine) {
      window.open(`tel:${machine.ownerPhone}`, '_self');
    }
  }
}
