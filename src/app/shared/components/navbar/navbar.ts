import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, Menu, X, Calendar } from 'lucide-angular';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <nav 
      class="fixed top-0 left-0 w-full z-50 transition-all duration-300"
      [class.py-4]="!isScrolled()"
      [class.py-2]="isScrolled()"
      [class.bg-white/80]="isScrolled()"
      [class.backdrop-blur-md]="isScrolled()"
      [class.shadow-sm]="isScrolled()"
    >
      <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <!-- Logo -->
        <a routerLink="/" class="flex items-center gap-3 group">
          <div class="h-14 w-auto flex items-center justify-center transition-transform group-hover:scale-105 drop-shadow-sm">
            <img src="https://i.ibb.co/TMgcW28Z/Gemini-Generated-Image-3giwql3giwql3giw-1.png" alt="ADIATO Logo" class="h-full w-auto object-contain">
          </div>
          <div class="flex flex-col leading-tight">
            <span 
              class="text-2xl font-black tracking-tighter transition-colors duration-300"
              [class.text-white]="!isScrolled()"
              [class.text-adiato-dark]="isScrolled()"
            >ADIATO</span>
            <span 
              class="text-[10px] uppercase tracking-[0.2em] font-bold transition-colors duration-300"
              [class.text-white/80]="!isScrolled()"
              [class.text-primary]="isScrolled()"
            >Logística Reversa</span>
          </div>
        </a>

        <!-- Desktop Menu -->
        <div class="hidden lg:flex items-center gap-8">
          @for (item of menuItems; track item.label) {
            <a 
              [href]="item.path" 
              class="text-sm font-bold transition-colors relative group py-2"
              [class.text-white/90]="!isScrolled()"
              [class.text-adiato-dark/70]="isScrolled()"
              [class.hover:text-white]="!isScrolled()"
              [class.hover:text-primary]="isScrolled()"
            >
              {{ item.label }}
              <span 
                class="absolute bottom-0 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                [class.bg-white]="!isScrolled()"
                [class.bg-primary]="isScrolled()"
              ></span>
            </a>
          }
          
          <a 
            href="#agendar" 
            class="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full font-semibold transition-all hover:shadow-lg hover:shadow-primary/20 flex items-center gap-2 text-sm"
          >
            <lucide-angular [img]="Calendar" class="w-4 h-4"></lucide-angular>
            Agendar Coleta
          </a>
        </div>

        <!-- Mobile Toggle -->
        <button 
          class="lg:hidden p-2 text-adiato-dark"
          (click)="isOpen.set(!isOpen())"
          aria-label="Toggle Menu"
        >
          <lucide-angular [img]="isOpen() ? X : Menu" class="w-6 h-6"></lucide-angular>
        </button>
      </div>

      <!-- Mobile Menu -->
      @if (isOpen()) {
        <div 
          class="lg:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl py-6 px-6 animate-in slide-in-from-top duration-300"
        >
          <div class="flex flex-col gap-4">
            @for (item of menuItems; track item.label) {
              <a 
                [href]="item.path" 
                class="text-lg font-medium text-adiato-dark hover:text-primary transition-colors py-2"
                (click)="isOpen.set(false)"
              >
                {{ item.label }}
              </a>
            }
            <a 
              href="#agendar" 
              class="bg-primary text-white px-6 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 mt-4"
              (click)="isOpen.set(false)"
            >
              <lucide-angular [img]="Calendar" class="w-5 h-5"></lucide-angular>
              Agendar Coleta
            </a>
          </div>
        </div>
      }
    </nav>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class Navbar {
  readonly Calendar = Calendar;
  readonly Menu = Menu;
  readonly X = X;

  isOpen = signal(false);
  isScrolled = signal(false);

  menuItems = [
    { label: 'Início', path: '#' },
    { label: 'A ADIATO', path: '#sobre' },
    { label: 'Logística Reversa', path: '#logistica' },
    { label: 'Recebimento Itinerante', path: '#itinerante' },
    { label: 'Embalômetro', path: '#embalometro' },
    { label: 'Blog', path: '#blog' },
    { label: 'Contato', path: '#contato' },
  ];

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 20);
  }
}
