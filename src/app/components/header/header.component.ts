import { Component } from '@angular/core';
import {
  LucideAngularModule,
  Activity,
  Search,
  Download,
  Trash2,
  Settings2Icon,
} from 'lucide-angular';

@Component({
  selector: 'app-header',
  imports: [LucideAngularModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  title = 'Cryptic Log Analytics';
  readonly ActivityIcon = Activity;
  readonly SearchIcon = Search;
  readonly DownloadIcon = Download;
  readonly Trash2Icon = Trash2;
  readonly Settings2Icon = Settings2Icon;
}
