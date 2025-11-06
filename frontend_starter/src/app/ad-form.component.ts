import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { AdService } from './services/ad.service';
import { Ad } from './models/ad.model';
import { MapSelectorComponent } from './map-selector.component';

@Component({
  selector: 'app-ad-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MapSelectorComponent],
  template: `
    <div class="ad-form">
      <form [formGroup]="form" (ngSubmit)="save()">
        <input formControlName="title" placeholder="Title" />
        <textarea formControlName="description" placeholder="Description"></textarea>
        <input formControlName="price" type="number" placeholder="Price" />
        <map-selector (locationSelected)="onLocation($event)" [lat]="form.value.latitude" [lng]="form.value.longitude"></map-selector>
        <button type="submit">Save</button>
        <button type="button" (click)="cancel.emit()">Cancel</button>
      </form>
    </div>
  `
})
export class AdFormComponent {
  @Input() ad?: Ad | null;
  @Output() saved = new EventEmitter<Ad>();
  @Output() cancel = new EventEmitter<void>();

  form = this.fb.group({
    id: [''],
    title: [''],
    description: [''],
    price: [0],
    latitude: [null],
    longitude: [null],
  });

  constructor(private fb: FormBuilder, private adService: AdService) {}

  ngOnChanges() {
    if (this.ad) this.form.patchValue(this.ad);
  }

  async save() {
    const val = this.form.value;
    let res: Ad;
    if (val.id) res = await this.adService.update(val.id, val);
    else res = await this.adService.create(val);
    this.saved.emit(res);
  }

  onLocation(loc: {lat:number, lng:number}) {
    this.form.patchValue({ latitude: loc.lat, longitude: loc.lng });
  }
}
