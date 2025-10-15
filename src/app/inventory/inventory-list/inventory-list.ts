import { Component, OnDestroy, OnInit } from '@angular/core';
import { InventoryService, InventoryItem } from '../inventory.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ConfirmationModalComponent } from '../../shared/confirmation-modal/confirmation-modal';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, ConfirmationModalComponent],
  templateUrl: './inventory-list.html',
  styleUrls: ['./inventory-list.css']
})
export class InventoryListComponent implements OnInit, OnDestroy {
  items: InventoryItem[] = [];
  filteredItems: InventoryItem[] = [];
  filterName = '';
  filterCategory = '';
  sortBy = 'name';
  error: string | null = null;
  showDeleteModal = false;
  selectedItem: InventoryItem | null = null;
  private updateSubscription: Subscription | null = null;

  constructor(private inventoryService: InventoryService) {}

  ngOnInit() {
    this.filterName = ''; 
    this.filterCategory = '';
    this.loadItems();
    this.updateSubscription = this.inventoryService.onInventoryUpdate().subscribe(() => {
      this.loadItems();
    });
  }

  loadItems() {
    console.log('Loading inventory items...');
    this.inventoryService.getInventory().subscribe({
      next: (response) => {
        console.log('Loaded inventory response:', response);
        this.items = response.inventory || [];
        this.filteredItems = [...this.items]; 
        this.applyFilter();
      },
      error: (err) => {
        this.error = err.message || 'Failed to load inventory';
        console.error('Inventory load error:', err);
      }
    });
  }

  applyFilter() {
    console.log('Applying filter:', { filterName: this.filterName, filterCategory: this.filterCategory });
    this.filteredItems = this.items.filter(item =>
      (!this.filterName || item.ingredientName.toLowerCase().includes(this.filterName.toLowerCase())) &&
      (!this.filterCategory || item.category === this.filterCategory)
    );
    this.applySort();
  }

  applySort() {
    console.log('Applying sort:', this.sortBy);
    this.filteredItems.sort((a, b) => {
      switch (this.sortBy) {
        case 'name':
          return a.ingredientName.localeCompare(b.ingredientName);
        case 'quantity':
          return a.quantity - b.quantity;
        case 'expirationDate':
          return new Date(a.expirationDate).getTime() - new Date(b.expirationDate).getTime();
        default:
          return 0;
      }
    });
  }

  isExpired(expirationDate: string): boolean {
    return new Date(expirationDate) < new Date();
  }

  isLowStock(quantity: number): boolean {
    return quantity < 5;
  }

  get totalValue(): number {
    return this.filteredItems.reduce((sum, item) => sum + (item.quantity * item.cost), 0);
  }

  openDeleteModal(item: InventoryItem) {
    this.selectedItem = item;
    this.showDeleteModal = true;
  }

  deleteItem() {
    if (this.selectedItem) {
      console.log('Deleting item:', this.selectedItem.inventoryId);
      this.inventoryService.deleteItem(this.selectedItem.inventoryId).subscribe({
        next: () => {
          this.items = this.items.filter(i => i.inventoryId !== this.selectedItem!.inventoryId);
          this.applyFilter();
          this.showDeleteModal = false;
          this.selectedItem = null;
          this.inventoryService.notifyInventoryUpdate();
        },
        error: (err) => {
          this.error = err.message || 'Failed to delete item';
          this.showDeleteModal = false;
          console.error('Delete item error:', err);
        }
      });
    }
  }

  ngOnDestroy() {
    if (this.updateSubscription) {
      this.updateSubscription.unsubscribe();
    }
  }
}