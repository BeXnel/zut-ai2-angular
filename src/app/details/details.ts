import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { Person } from '../person';
import { PersonLs } from '../person-ls';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  personId: string | null = null;
  person?: Person;

  constructor(private route: ActivatedRoute, private personLsService: PersonLs) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.personId = params.get('id');
      this.person = this.personId
        ? this.personLsService.getPerson(parseInt(this.personId))
        : undefined;
    });
  }
}
