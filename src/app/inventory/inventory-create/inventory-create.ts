import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { InventoryService, InventoryItem } from '../inventory.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-inventory-create',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './inventory-create.html',
  styleUrls: ['./inventory-create.css']
})
export class InventoryCreateComponent {
  item: Partial<InventoryItem> = {
    ingredientName: '',
    quantity: 1,
    unit: 'pieces',
    category: 'Other',
    purchaseDate: new Date().toISOString().split('T')[0], 
    expirationDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], 
    location: 'Pantry',
    cost: 0.01
  };
  error: string | null = null;

  constructor(private inventoryService: InventoryService, private router: Router) {}

  onSubmit() {
    this.error = null;
    // Validate form inputs
    if (!this.item.ingredientName || this.item.ingredientName.length < 3) {
      this.error = 'Ingredient name must be at least 3 characters';
      return;
    }
    if (!this.item.quantity || this.item.quantity < 0.01) {
      this.error = 'Quantity must be at least 0.01';
      return;
    }
    if (!this.item.unit) {
      this.error = 'Unit is required';
      return;
    }
    if (!this.item.category) {
      this.error = 'Category is required';
      return;
    }
    if (!this.item.purchaseDate || isNaN(new Date(this.item.purchaseDate).getTime())) {
      this.error = 'Valid purchase date is required';
      return;
    }
    if (!this.item.expirationDate || isNaN(new Date(this.item.expirationDate).getTime())) {
      this.error = 'Valid expiration date is required';
      return;
    }
    if (new Date(this.item.expirationDate) <= new Date(this.item.purchaseDate)) {
      this.error = 'Expiration date must be after purchase date';
      return;
    }
    if (!this.item.location) {
      this.error = 'Location is required';
      return;
    }
    if (!this.item.cost || this.item.cost < 0.01) {
      this.error = 'Cost must be at least 0.01';
      return;
    }
    console.log('Submitting item:', this.item);
    this.inventoryService.createItem(this.item).subscribe({
      next: () => {
        this.inventoryService.notifyInventoryUpdate();
        this.router.navigate(['/inventory']);
      },
      error: (err) => {
        this.error = err.error?.message || err.message || 'Failed to create item';
        console.error('Create item error:', err);
      }
    });
  }
}