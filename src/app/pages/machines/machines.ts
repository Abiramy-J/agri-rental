import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MachineService } from '../../services/machine.service';
import { Machine, MachineType, MachineSearchRequest, getMachineTypeName } from '../../models';

@Component({
  selector: 'app-machines',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './machines.html',
  styleUrl: './machines.css'
})
export class MachinesComponent implements OnInit {
  // Data
  machines = signal<Machine[]>([]);

  // UI State
  isLoading = signal(true);
  errorMessage = signal<string | null>(null);

  // Filters
  searchTerm = '';
  selectedDistrict = '';
  selectedType: MachineType | null = null;
  minPrice: number | null = null;
  maxPrice: number | null = null;
  hasOperator: boolean | null = null;

  // Options
  machineTypes = [
    { value: MachineType.Tractor, label: 'Tractor' },
    { value: MachineType.Harvester, label: 'Harvester' },
    { value: MachineType.Plough, label: 'Plough' },
    { value: MachineType.Seeder, label: 'Seeder' },
    { value: MachineType.Sprayer, label: 'Sprayer' },
    { value: MachineType.Thresher, label: 'Thresher' },
    { value: MachineType.Cultivator, label: 'Cultivator' },
    { value: MachineType.Rotavator, label: 'Rotavator' },
    { value: MachineType.WaterPump, label: 'Water Pump' },
    { value: MachineType.Other, label: 'Other' }
  ];

  districts = [
    'Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo',
    'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara',
    'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar',
    'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya',
    'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya'
  ];

  constructor(private machineService: MachineService) {}

  ngOnInit(): void {
    this.loadMachines();
  }

  loadMachines(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    const searchRequest: MachineSearchRequest = {};

    if (this.searchTerm) searchRequest.searchTerm = this.searchTerm;
    if (this.selectedDistrict) searchRequest.district = this.selectedDistrict;
    if (this.selectedType !== null) searchRequest.machineType = this.selectedType;
    if (this.minPrice !== null) searchRequest.minPrice = this.minPrice;
    if (this.maxPrice !== null) searchRequest.maxPrice = this.maxPrice;
    if (this.hasOperator !== null) searchRequest.hasOperator = this.hasOperator;

    this.machineService.search(searchRequest).subscribe({
      next: (machines) => {
        this.machines.set(machines);
        this.isLoading.set(false);
      },
      error: (error) => {
        console.error('Error loading machines:', error);
        this.errorMessage.set('Failed to load machines. Please try again.');
        this.isLoading.set(false);
        // Load sample data for demo
        this.loadSampleData();
      }
    });
  }

  private loadSampleData(): void {
    // Sample data for when backend is not available
    const sampleMachines: Machine[] = [
      {
        id: '1',
        ownerId: 'owner1',
        name: 'John Deere 5050D Tractor',
        description: 'Powerful 50HP tractor suitable for all farming needs',
        machineType: MachineType.Tractor,
        status: 'Available' as any,
        verificationStatus: 'Approved' as any,
        hourlyRate: 2500,
        dailyRate: 15000,
        location: 'Anuradhapura',
        district: 'Anuradhapura',
        city: 'Anuradhapura',
        hasOperator: true,
        operatorChargePerHour: 500,
        primaryImageUrl: 'https://images.unsplash.com/photo-1605338803155-3247c96e12c8?w=400',
        averageRating: 4.8,
        totalReviews: 24,
        createdAt: new Date()
      },
      {
        id: '2',
        ownerId: 'owner2',
        name: 'Kubota DC-70 Harvester',
        description: 'High-efficiency combine harvester for paddy fields',
        machineType: MachineType.Harvester,
        status: 'Available' as any,
        verificationStatus: 'Approved' as any,
        hourlyRate: 5000,
        dailyRate: 35000,
        perAcreRate: 8000,
        location: 'Polonnaruwa',
        district: 'Polonnaruwa',
        hasOperator: true,
        operatorChargePerHour: 800,
        primaryImageUrl: 'https://images.unsplash.com/photo-1591638246083-fef7c2b9f95c?w=400',
        averageRating: 4.5,
        totalReviews: 18,
        createdAt: new Date()
      },
      {
        id: '3',
        ownerId: 'owner3',
        name: 'Mahindra Rotavator',
        description: 'Heavy-duty rotavator for soil preparation',
        machineType: MachineType.Rotavator,
        status: 'Available' as any,
        verificationStatus: 'Approved' as any,
        hourlyRate: 1800,
        dailyRate: 12000,
        location: 'Kurunegala',
        district: 'Kurunegala',
        hasOperator: false,
        primaryImageUrl: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=400',
        averageRating: 4.2,
        totalReviews: 12,
        createdAt: new Date()
      },
      {
        id: '4',
        ownerId: 'owner4',
        name: 'Honda Water Pump WB30',
        description: 'Portable water pump for irrigation',
        machineType: MachineType.WaterPump,
        status: 'Available' as any,
        verificationStatus: 'Approved' as any,
        hourlyRate: 500,
        dailyRate: 3000,
        location: 'Hambantota',
        district: 'Hambantota',
        hasOperator: false,
        primaryImageUrl: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400',
        averageRating: 4.6,
        totalReviews: 32,
        createdAt: new Date()
      },
      {
        id: '5',
        ownerId: 'owner5',
        name: 'Massey Ferguson Plough',
        description: '3-furrow reversible plough for deep tillage',
        machineType: MachineType.Plough,
        status: 'Available' as any,
        verificationStatus: 'Approved' as any,
        hourlyRate: 1500,
        dailyRate: 10000,
        location: 'Matale',
        district: 'Matale',
        hasOperator: true,
        operatorChargePerHour: 400,
        primaryImageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400',
        averageRating: 4.3,
        totalReviews: 15,
        createdAt: new Date()
      },
      {
        id: '6',
        ownerId: 'owner6',
        name: 'Sprayer Tank 500L',
        description: 'Tractor-mounted boom sprayer for pesticide application',
        machineType: MachineType.Sprayer,
        status: 'Available' as any,
        verificationStatus: 'Approved' as any,
        hourlyRate: 1200,
        dailyRate: 8000,
        location: 'Jaffna',
        district: 'Jaffna',
        hasOperator: true,
        operatorChargePerHour: 350,
        primaryImageUrl: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400',
        averageRating: 4.4,
        totalReviews: 9,
        createdAt: new Date()
      }
    ];

    this.machines.set(sampleMachines);
  }

  onSearch(): void {
    this.loadMachines();
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedDistrict = '';
    this.selectedType = null;
    this.minPrice = null;
    this.maxPrice = null;
    this.hasOperator = null;
    this.loadMachines();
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
}
