import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InventoryService, InventoryItem } from '../inventory.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-inventory-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './inventory-edit.html',
  styleUrls: ['./inventory-edit.css']
})
export class InventoryEditComponent implements OnInit {
  item: Partial<InventoryItem> | null = null;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private inventoryService: InventoryService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.inventoryService.getItem(id).subscribe({
        next: (item) => {
          this.item = item;
          this.item.purchaseDate = new Date(item.purchaseDate).toISOString().split('T')[0];
          this.item.expirationDate = new Date(item.expirationDate).toISOString().split('T')[0];
        },
        error: (err) => {
          this.error = err.message || 'Failed to load item';
        }
      });
    }
  }

  onSubmit() {
    if (this.item) {
      this.error = null;
      this.inventoryService.updateItem(this.item).subscribe({
        next: () => {
          this.inventoryService.notifyInventoryUpdate();
          this.router.navigate(['/inventory']);
        },
        error: (err) => {
          this.error = err.error?.message || err.message || 'Failed to update item';
          console.error('Update item error:', err);
        }
      });
    }
  }
}