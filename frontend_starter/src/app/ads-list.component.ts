import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdService } from './services/ad.service';
import { Ad } from './models/ad.model';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';

@Component({
  selector: 'ads-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div>
      <input [formControl]="_search" placeholder="Search title..." />
      <button (click)="newAd()">New Ad</button>
      <div *ngFor="let ad of ads">
        <h3>{{ad.title}} — {{ad.price | currency}}</h3>
        <p>{{ad.description}}</p>
        <small *ngIf="ad.latitude">📍 {{ad.latitude}}, {{ad.longitude}}</small>
        <button (click)="edit(ad)">Edit</button>
        <button (click)="delete(ad.id)">Delete</button>
      </div>
      <app-ad-form *ngIf="editing" [ad]="editing" (saved)="onSaved($event)" (cancel)="onCancel()"></app-ad-form>
    </div>
  `
})
export class AdsListComponent implements OnInit {
  ads: Ad[] = [];
  editing: Ad | null = null;
  _search = new FormControl('');

  constructor(private adService: AdService) {}

  ngOnInit() {
    this.load();
    this._search.valueChanges.pipe(debounceTime(300)).subscribe(() => this.load());
  }

  load() {
    const q = this._search.value || '';
    this.adService.getAll(q).then(a => this.ads = a);
  }

  newAd() {
    this.editing = { id: '', title: '', description: '', price: 0 };
  }

  edit(ad: Ad) {
    this.editing = { ...ad };
  }

  delete(id: string) {
    if (!confirm('Delete ad?')) return;
    this.adService.delete(id).then(() => this.load());
  }

  onSaved(saved: Ad) {
    this.editing = null;
    this.load();
  }

  onCancel() {
    this.editing = null;
  }
}
