import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { LucideAngularModule, ArrowRight, ShieldCheck, Recycle, Sprout, Heart, Users, CheckCircle2, ChevronRight, Play, Download, ExternalLink, Calendar, MapPin, Phone, Mail, Instagram, MessageCircle } from 'lucide-angular';
import { Navbar } from '../../shared/components/navbar/navbar';
import { Footer } from '../../shared/components/footer/footer';
import { NgxApexchartsModule, ApexOptions } from 'ngx-apexcharts';
import { animate, stagger } from 'motion';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule, LucideAngularModule, Navbar, Footer, NgxApexchartsModule, FormsModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styles: [`
    .hero-mask {
      -webkit-mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
      mask-image: linear-gradient(to bottom, black 80%, transparent 100%);
    }
    
    .blob {
      filter: blur(80px);
      animation: rotate 30s infinite linear;
    }

    @keyframes rotate {
      from { transform: rotate(0deg) scale(1); }
      to { transform: rotate(360deg) scale(1.2); }
    }
    
    .step-line::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 100%;
      width: 100%;
      height: 2px;
      background: repeating-linear-gradient(90deg, #00D632, #00D632 10px, transparent 10px, transparent 20px);
      z-index: 0;
    }
  `]
})
export class HomePage implements OnInit {
  // Lucide Icons
  readonly ArrowRight = ArrowRight;
  readonly ShieldCheck = ShieldCheck;
  readonly Recycle = Recycle;
  readonly Sprout = Sprout;
  readonly Heart = Heart;
  readonly Users = Users;
  readonly CheckCircle2 = CheckCircle2;
  readonly ChevronRight = ChevronRight;
  readonly Play = Play;
  readonly Download = Download;
  readonly ExternalLink = ExternalLink;
  readonly Calendar = Calendar;
  readonly MapPin = MapPin;
  readonly Phone = Phone;
  readonly Mail = Mail;
  readonly Instagram = Instagram;
  readonly MessageCircle = MessageCircle;

  private fb = inject(FormBuilder);
  private platformId = inject(PLATFORM_ID);

  // Embalometro Chart Options
  public chartOptions: any = {
    series: [
      {
        name: "Toneladas Recolhidas",
        data: [120, 150, 180, 210, 245, 290, 320, 380, 420, 480, 520, 600]
      }
    ],
    chart: {
      height: 350,
      type: "area",
      toolbar: { show: false },
      animations: { enabled: true },
      fontFamily: 'inherit',
      background: 'transparent'
    },
    colors: ["#00D632"],
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 3 },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [20, 100]
      }
    },
    grid: { borderColor: "#f1f1f1", strokeDashArray: 4 },
    xaxis: {
      categories: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
      axisBorder: { show: false },
      axisTicks: { show: false }
    },
    yaxis: { labels: { style: { colors: '#8C8B88' } } },
    tooltip: { theme: 'light', x: { show: true } }
  };

  // Form
  bookingForm = this.fb.group({
    producerName: ['', Validators.required],
    farmName: ['', Validators.required],
    city: ['', Validators.required],
    phone: ['', Validators.required],
    quantity: ['', Validators.required],
    packagingType: ['plástico', Validators.required],
    preferredDate: ['', Validators.required],
    notes: ['']
  });
  
  formSubmitted = false;

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.initAnimations();
    }
  }

  initAnimations() {
    setTimeout(() => {
      animate(".fade-in", { opacity: [0, 1], y: [40, 0] }, { duration: 0.8, delay: stagger(0.1) });
      animate(".scale-in", { opacity: [0, 1], scale: [0.9, 1] }, { duration: 1, ease: 'easeOut' });
    }, 100);
  }

  onSubmit() {
    if (this.bookingForm.valid) {
      this.formSubmitted = true;
      console.log('Agendamento:', this.bookingForm.value);
      setTimeout(() => {
        this.formSubmitted = false;
        this.bookingForm.reset();
      }, 3000);
    }
  }

  socialProjects = [
    {
      title: 'Gurupi Recicla',
      desc: 'Parceria focada na educação ambiental urbana e descarte correto de resíduos sólidos.',
      icon: Recycle,
      tag: 'Ambiental'
    },
    {
      title: 'Campanha do Alimento',
      desc: 'Doação de cestas básicas para comunidades carentes impactadas pela entressafra.',
      icon: Heart,
      tag: 'Social'
    },
    {
      title: 'Natureza Viva',
      desc: 'Programa de plantio de mudas nativas em áreas degradadas por práticas antigas.',
      icon: Sprout,
      tag: 'Ecológico'
    }
  ];

  itinerantEvents = [
    { city: 'Dueré', date: '25 Mai', status: 'Confirmado' },
    { city: 'Gurupi', date: '28 Mai', status: 'Confirmado' },
    { city: 'Paraná', date: '02 Jun', status: 'Aguardando' },
    { city: 'Palmeirópolis', date: '05 Jun', status: 'Confirmado' },
    { city: 'São Valério', date: '10 Jun', status: 'Confirmado' },
    { city: 'Araguaçu', date: '15 Jun', status: 'Planejado' }
  ];

  educationalCards = [
    { title: 'Tríplice Lavagem', desc: 'O passo fundamental para a reciclagem segura das embalagens.' },
    { title: 'Armazenamento', desc: 'Normas técnicas para manter as embalagens seguras na fazenda.' },
    { title: 'Legislação', desc: 'Entenda as responsabilidades compartilhadas na lei brasileira.' },
    { title: 'Segurança', desc: 'Uso de EPIs fundamentais no manuseio de embalagens vazias.' }
  ];
}
