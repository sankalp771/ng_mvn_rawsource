import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Order, OrderItem, RawMaterial, QualityRating } from '../models/models';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly BASE = 'http://localhost:8080/api';

  constructor(private http: HttpClient, private auth: AuthService) {}

  private headers(): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${this.auth.token}` });
  }

  getMyOrders(consumerId: number): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.BASE}/consumers/${consumerId}/orders`, { headers: this.headers() });
  }

  getOrderItems(orderId: number): Observable<OrderItem[]> {
    return this.http.get<OrderItem[]>(`${this.BASE}/orders/${orderId}/items`, { headers: this.headers() });
  }

  getAllMaterials(): Observable<RawMaterial[]> {
    return this.http.get<RawMaterial[]>(`${this.BASE}/raw-materials`);
  }

  getMaterialRatings(materialId: number): Observable<QualityRating[]> {
    return this.http.get<QualityRating[]>(`${this.BASE}/raw-materials/${materialId}/ratings`);
  }
}
