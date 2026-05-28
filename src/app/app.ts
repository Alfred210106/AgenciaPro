import { Component, signal } from '@angular/core';

// 👇 IMPORTAS TUS COMPONENTES
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Insights } from './components/insights/insights';
import { Proyectos } from './components/proyectos/proyectos';
import { Testimonios } from './components/testimonios/testimonios';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  // 👇 AQUÍ LOS AGREGAS
  imports: [Navbar, Hero, Insights, Proyectos, Testimonios, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('agencia-pro');
}