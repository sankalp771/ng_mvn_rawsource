import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { Order, OrderItem, Consumer } from '../../../core/models/models';

@Component({
  selector: 'app-consumer-dashboard',
  templateUrl: './consumer-dashboard.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class ConsumerDashboardComponent implements OnInit {
  currentUser: Consumer | null = null;
  orders: Order[] = [];
  selectedOrder: Order | null = null;
  orderItems: OrderItem[] = [];
  loading = true;
  itemsLoading = false;
  error = '';

  constructor(private api: ApiService, private auth: AuthService) {}

  ngOnInit(): void {
    this.currentUser = this.auth.currentUser;
    if (this.currentUser) {
      this.api.getMyOrders(this.currentUser.consumerId).subscribe({
        next: orders => { this.orders = orders; this.loading = false; },
        error: () => { this.error = 'Failed to load orders'; this.loading = false; }
      });
    }
  }

  selectOrder(order: Order): void {
    if (this.selectedOrder?.orderId === order.orderId) {
      this.selectedOrder = null;
      this.orderItems = [];
      return;
    }
    this.selectedOrder = order;
    this.itemsLoading = true;
    this.api.getOrderItems(order.orderId).subscribe({
      next: items => { this.orderItems = items; this.itemsLoading = false; },
      error: () => { this.itemsLoading = false; }
    });
  }

  logout(): void {
    this.auth.logout();
  }
}
