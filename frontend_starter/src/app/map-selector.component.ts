import { Component, Input, Output, EventEmitter, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'map-selector',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div>
      <div #mapContainer style="width:100%;height:300px;border:1px solid #ddd"></div>
      <p *ngIf="lat">Selected: {{lat}}, {{lng}}</p>
    </div>
  `
})
export class MapSelectorComponent implements AfterViewInit {
  @Input() lat?: number | null;
  @Input() lng?: number | null;
  @Output() locationSelected = new EventEmitter<{lat:number,lng:number}>();
  @ViewChild('mapContainer', {static:true}) mapContainer!: ElementRef<HTMLDivElement>;
  map: any;
  marker: any;

  ngAfterViewInit() {
    // The Google Maps JS API must be loaded in index.html with your API key
    if (!(window as any).google || !(window as any).google.maps) {
      console.warn('Google Maps JS API not loaded. Add script to index.html with your API key.');
      return;
    }
    const center = { lat: this.lat ?? 32.0853, lng: this.lng ?? 34.7818 }; // default: Tel Aviv
    this.map = new (window as any).google.maps.Map(this.mapContainer.nativeElement, { center, zoom: 12 });
    this.map.addListener('click', (e: any) => {
      const pos = { lat: e.latLng.lat(), lng: e.latLng.lng() };
      this.setMarker(pos);
      this.locationSelected.emit(pos);
    });
    if (this.lat && this.lng) this.setMarker({lat: this.lat, lng: this.lng});
  }

  setMarker(pos: {lat:number,lng:number}) {
    if (!this.marker) {
      this.marker = new (window as any).google.maps.Marker({ position: pos, map: this.map });
    } else {
      this.marker.setPosition(pos);
    }
    this.map.panTo(pos);
  }
}
