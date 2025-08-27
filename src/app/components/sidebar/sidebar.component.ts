import { Component } from '@angular/core';
import {
  BarChart3,
  AlertCircle,
  Info,
  Bug,
  CircleCheck,
  LucideAngularModule,
} from 'lucide-angular';

@Component({
  selector: 'app-sidebar',
  imports: [LucideAngularModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css',
})
export class SidebarComponent {
  readonly BarChart3 = BarChart3;
  readonly AlertCircle = AlertCircle;
  readonly Info = Info;
  readonly Bug = Bug;
  readonly CircleCheck = CircleCheck;
}
