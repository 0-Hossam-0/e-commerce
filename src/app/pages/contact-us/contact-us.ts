import { Component } from '@angular/core';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { LucideAngularModule, Mail, Phone, Timer,MessageCircleQuestionMark} from 'lucide-angular';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-contact-us',
  imports: [Footer, Header, LucideAngularModule, RouterLink],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css',
})
export class ContactUs {
  readonly emailIcon = Mail
  readonly phoneIcon = Phone
  readonly responseTimeIcon = Timer
  readonly questionIcon = MessageCircleQuestionMark;
}
