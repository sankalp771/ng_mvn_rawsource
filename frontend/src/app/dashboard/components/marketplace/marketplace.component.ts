import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { RawMaterial, QualityRating } from '../../../core/models/models';

@Component({
  selector: 'app-marketplace',
  templateUrl: './marketplace.component.html',
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class MarketplaceComponent implements OnInit {
  materials: RawMaterial[] = [];
  ratingsMap: Record<number, QualityRating[]> = {};
  loading = true;
  error = '';

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.api.getAllMaterials().subscribe({
      next: materials => { this.materials = materials; this.loading = false; },
      error: () => { this.error = 'Failed to load materials'; this.loading = false; }
    });
  }

  loadRatings(material: RawMaterial): void {
    if (this.ratingsMap[material.materialId]) return;
    this.api.getMaterialRatings(material.materialId).subscribe({
      next: ratings => { this.ratingsMap[material.materialId] = ratings; }
    });
  }

  avgScore(materialId: number): number | null {
    const ratings = this.ratingsMap[materialId];
    if (!ratings || ratings.length === 0) return null;
    return ratings.reduce((sum, r) => sum + r.aggregateScore, 0) / ratings.length;
  }
}
