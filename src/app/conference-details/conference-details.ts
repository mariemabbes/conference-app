import { Component, output, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Conference } from '../models/conference';

@Component({
  selector: 'app-conference-details',
  imports: [DatePipe, RouterLink],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  c = input<Conference | null>(null);
  isBooked = input<boolean>(false);
  participation = output<Conference>();
}

