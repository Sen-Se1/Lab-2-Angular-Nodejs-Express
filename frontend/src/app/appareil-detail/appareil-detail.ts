import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AppareilService } from '../services/appareil';

@Component({
  selector: 'app-appareil-detail',
  standalone: false,
  templateUrl: './appareil-detail.html',
  styleUrl: './appareil-detail.scss',
})
export class AppareilDetail {
  appareil: any;
  index: string = '';
  constructor(private route: ActivatedRoute, private appareilService: AppareilService) {}

  ngOnInit() {
    this.index = this.route.snapshot.params['id'];
    this.appareil = this.appareilService.getAppareil(this.index);

    this.appareilService.getAppareil(this.index).subscribe((appareil) => {
      this.appareil = appareil;
    });
  }
}
