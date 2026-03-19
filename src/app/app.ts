import { Component, signal, inject, effect } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('imaginarium-marketplace');
  lang = signal('en');
  isMobile = signal(false);
  sidebarOpen = signal(false);
  theme = signal('dark');

  private router = inject(Router);
  private document = inject(DOCUMENT);

  constructor() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      // Automatically hide the sidebar when navigation successfully completes
      if (this.sidebarOpen()) {
        this.closeSidebar();
      }

      const urlMatches = event.urlAfterRedirects.match(/^\/([a-z]{2})/);
      const urlLang = urlMatches ? urlMatches[1] : 'en';
      if (this.lang() !== urlLang) {
        this.lang.set(urlLang);
      }
    });

    effect(() => {
      const htmlTag = this.document.documentElement;
      htmlTag.lang = this.lang();
      htmlTag.dir = this.lang() === 'ar' ? 'rtl' : 'ltr';
    });
  }

  toggleSidebar() {
    this.sidebarOpen.set(!this.sidebarOpen());
  }

  closeSidebar() {
    this.sidebarOpen.set(false);
  }

  toggleTheme() {
    const newTheme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(newTheme);
    this.document.documentElement.setAttribute('data-theme', newTheme);
  }

  switchLanguage(newLang: string, event: Event) {
    event.preventDefault();
    if (this.lang() === newLang) return;
    
    const currPath = this.router.url;
    const pathWithoutLang = currPath.replace(/^\/[a-z]{2}/, '');
    const nativePath = `/${newLang}${pathWithoutLang}`;
    this.router.navigateByUrl(nativePath);
  }
}
