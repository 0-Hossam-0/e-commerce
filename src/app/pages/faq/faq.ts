import { Component, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { FaqService } from '../../services/faq.service';
import { Faq as FaqType } from '../../types/faq.type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-faq',
  imports: [Header, Footer, CommonModule],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq implements OnInit {
  constructor(private faqService: FaqService) {}
  faqs: FaqType[] | null = null;
  ngOnInit(): void {
    this.faqService.getFaq().subscribe({
      next: (faqs) => {
        console.log(faqs);
        this.faqs = faqs;
      },
    });
  }
  toggleFAQ(button: Event) {
    const buttonElement = button.target as HTMLButtonElement;
    const answer = buttonElement.nextElementSibling as HTMLElement;
    const arrow = buttonElement.querySelector(
      '.faq-arrow'
    ) as HTMLOrSVGImageElement;

    if (answer.classList.contains('hidden')) {
      answer.classList.remove('hidden');
      arrow.classList.add('rotate-180');
    } else {
      answer.classList.add('hidden');
      arrow.classList.remove('rotate-180');
    }
  }
}
