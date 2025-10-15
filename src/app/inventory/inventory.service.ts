import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, Subject, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface InventoryItem {
  inventoryId: string;
  userId: string;
  ingredientName: string;
  quantity: number;
  unit: string;
  category: string;
  purchaseDate: string;
  expirationDate: string;
  location: string;
  cost: number;
  lastUpdated: string;
  createdDate: string;
}

export interface InventoryResponse {
  inventory: InventoryItem[];
  totalValue: number;
  expiringSoon: number;
  lowStock: number;
}

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private apiUrl = 'http://localhost:8080';
  private inventoryUpdated = new Subject<void>();

  constructor(private http: HttpClient) {}

  getInventory(): Observable<InventoryResponse> {
    console.log('Fetching inventory from:', `${this.apiUrl}/inventory-34897828?api=1`);
    return this.http.get<InventoryResponse>(`${this.apiUrl}/inventory-34897828?api=1`, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error fetching inventory:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to fetch inventory'));
      })
    );
  }

  getItem(inventoryId: string): Observable<InventoryItem> {
    console.log('Fetching item:', inventoryId);
    return this.http.get<InventoryItem>(`${this.apiUrl}/api/inventory/single-34897828?inventoryId=${inventoryId}`, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error fetching item:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to fetch item'));
      })
    );
  }

  createItem(item: Partial<InventoryItem>): Observable<InventoryItem> {
    console.log('Creating item with payload:', item);
    return this.http.post<InventoryItem>(`${this.apiUrl}/add-inventory-34897828`, item, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error creating item:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to create item'));
      })
    );
  }

  updateItem(item: Partial<InventoryItem>): Observable<InventoryItem> {
    console.log('Updating item with payload:', { inventoryId: item.inventoryId, ...item });
    return this.http.post<InventoryItem>(`${this.apiUrl}/edit-inventory-34897828`, { inventoryId: item.inventoryId, ...item }, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error updating item:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to update item'));
      })
    );
  }

  deleteItem(inventoryId: string): Observable<void> {
    console.log('Deleting item:', inventoryId);
    return this.http.post<void>(`${this.apiUrl}/delete-inventory-34897828`, { inventoryId }, { withCredentials: true }).pipe(
      catchError((error) => {
        console.error('Error deleting item:', error);
        return throwError(() => new Error(error.error?.message || 'Failed to delete item'));
      })
    );
  }

  notifyInventoryUpdate() {
    this.inventoryUpdated.next();
  }

  onInventoryUpdate(): Observable<void> {
    return this.inventoryUpdated.asObservable();
  }
}