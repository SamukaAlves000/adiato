import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Leaf, Instagram, Facebook, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-angular';

@Component({
  selector: 'app-footer',
  imports: [CommonModule, LucideAngularModule],
  template: `
    <footer class="bg-bg-dark text-white pt-24 pb-12 overflow-hidden relative">
      <!-- Decorative Element -->
      <div class="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"></div>
      
      <div class="max-w-7xl mx-auto px-6 relative z-10">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <!-- Brand Column -->
          <div class="space-y-6">
            <div class="flex items-center gap-4">
              <div class="h-16 w-auto flex items-center justify-center bg-white rounded-2xl p-2 shadow-inner">
                <img src="https://i.ibb.co/TMgcW28Z/Gemini-Generated-Image-3giwql3giwql3giw-1.png" alt="ADIATO Logo" class="h-full w-auto object-contain">
              </div>
              <div>
                <h3 class="text-2xl font-black tracking-tighter text-white">ADIATO</h3>
                <p class="text-[10px] text-primary uppercase tracking-widest font-black leading-none">Agro Sustentabilidade</p>
              </div>
            </div>
            <p class="text-adiato-gray-1 leading-relaxed font-medium">
              Associação dos Distribuidores de Insumos Agropecuários do Estado do Tocantins. Excelência em logística reversa desde 2012.
            </p>
            <div class="flex gap-4">
              <a href="#" class="w-10 h-10 bg-white/5 hover:bg-primary transition-all rounded-full flex items-center justify-center group">
                <lucide-angular [img]="Instagram" class="w-5 h-5 group-hover:scale-110"></lucide-angular>
              </a>
              <a href="#" class="w-10 h-10 bg-white/5 hover:bg-primary transition-all rounded-full flex items-center justify-center group">
                <lucide-angular [img]="Facebook" class="w-5 h-5 group-hover:scale-110"></lucide-angular>
              </a>
              <a href="#" class="w-10 h-10 bg-white/5 hover:bg-primary transition-all rounded-full flex items-center justify-center group">
                <lucide-angular [img]="Mail" class="w-5 h-5 group-hover:scale-110"></lucide-angular>
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div>
            <h4 class="text-lg font-bold mb-8">Institucional</h4>
            <ul class="space-y-4">
              @for (link of quickLinks; track link.label) {
                <li>
                  <a [href]="link.path" class="text-adiato-gray-1 hover:text-primary transition-colors flex items-center gap-2 group">
                    <span class="w-1 h-1 bg-primary rounded-full opacity-0 transition-opacity group-hover:opacity-100"></span>
                    {{ link.label }}
                  </a>
                </li>
              }
            </ul>
          </div>

          <!-- Contact Info -->
          <div>
            <h4 class="text-lg font-bold mb-8">Contato</h4>
            <div class="space-y-6">
              <div class="flex items-start gap-4">
                <div class="mt-1 text-primary">
                  <lucide-angular [img]="MapPin" class="w-5 h-5"></lucide-angular>
                </div>
                <p class="text-adiato-gray-1">
                  Gurupi - TO<br>
                  Sede Administrativa
                </p>
              </div>
              <div class="flex items-start gap-4">
                <div class="mt-1 text-primary">
                  <lucide-angular [img]="Phone" class="w-5 h-5"></lucide-angular>
                </div>
                <p class="text-adiato-gray-1">
                  (63) 9 9948-0521<br>
                  Segunda à Sexta, 08h às 17h
                </p>
              </div>
            </div>
          </div>

          <!-- Newsletter/CTA -->
          <div>
            <h4 class="text-lg font-bold mb-8">Sustentabilidade</h4>
            <p class="text-adiato-gray-1 mb-6">
              Acompanhe nossas campanhas itinerantes e dicas de preservação.
            </p>
            <button class="w-full bg-primary hover:bg-primary-dark text-white p-4 rounded-2xl font-bold flex items-center justify-center gap-2 group transition-all">
              Ver Calendário Itinerante
              <lucide-angular [img]="ArrowUpRight" class="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"></lucide-angular>
            </button>
          </div>
        </div>

        <div class="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-adiato-gray-2 text-center">
          <p>© 2026 ADIATO. CNPJ: 17.274.318/0001-63. Todos os direitos reservados.</p>
          <div class="flex gap-8">
            <a href="#" class="hover:text-white transition-colors">Privacidade</a>
            <a href="#" class="hover:text-white transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class Footer {
  readonly Leaf = Leaf;
  readonly Instagram = Instagram;
  readonly Facebook = Facebook;
  readonly Mail = Mail;
  readonly MapPin = MapPin;
  readonly Phone = Phone;
  readonly ArrowUpRight = ArrowUpRight;

  quickLinks = [
    { label: 'Quem Somos', path: '#sobre' },
    { label: 'Nossa Atuação', path: '#atuacao' },
    { label: 'Logística Reversa', path: '#logistica' },
    { label: 'Campanhas Sociais', path: '#campanhas' },
    { label: 'Educação Ambiental', path: '#educacao' },
    { label: 'Transparência', path: '#transparencia' },
  ];
}
