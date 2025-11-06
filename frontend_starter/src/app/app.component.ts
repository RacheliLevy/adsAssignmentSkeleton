import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AdsListComponent } from './ads-list.component';
import { AdFormComponent } from './ad-form.component';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterModule, AdsListComponent, AdFormComponent],
  template: `
    <div class="container">
      <h1>Ads Board (Starter)</h1>
      <ads-list></ads-list>
    </div>
  `,
})
export class AppComponent {}
