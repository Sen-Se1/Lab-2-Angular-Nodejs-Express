import { Component } from '@angular/core';

import { Appareil, AppareilService } from '../services/appareil';

@Component({
  selector: 'app-appareil-dashboard',
  standalone: false,
  templateUrl: './appareil-dashboard.html',
  styleUrl: './appareil-dashboard.scss',
})
export class AppareilDashboard {
 appareils: Appareil[] = [];
  loading = false;

  constructor(private appareilService: AppareilService) {}

  ngOnInit(): void {
    this.loadAppareils();
  }

  loadAppareils(): void {
    this.loading = true;
    this.appareilService.getAppareils().subscribe({
      next: (listAppareils) => {
        this.appareils = listAppareils;
        this.appareilService.setAppareils(listAppareils);
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  get allOn(): boolean {
    return this.appareils.every((a) => a.status === 'Allumé');
  }

  get allOff(): boolean {
    return this.appareils.every((a) => a.status === 'Eteint');
  }

  onSwitchAllOn(): void {
    if (this.allOn) return;
    this.loading = true;
    this.appareilService.switchOnAll();
    setTimeout(() => this.loadAppareils(), 500);
  }

  onSwitchAllOff(): void {
    if (this.allOff) return;
    this.loading = true;
    this.appareilService.switchOffAll();
    setTimeout(() => this.loadAppareils(), 500);
  }

  onSwitchOneOn(index: number): void {
    if (this.appareils[index].status === 'Allumé') return;
    this.loading = true;
    this.appareilService.switchOneOn(index);
    setTimeout(() => this.loadAppareils(), 500);
  }

  onSwitchOneOff(index: number): void {
    if (this.appareils[index].status === 'Eteint') return;
    this.loading = true;
    this.appareilService.switchOneOff(index);
    setTimeout(() => this.loadAppareils(), 500);
  }
}
