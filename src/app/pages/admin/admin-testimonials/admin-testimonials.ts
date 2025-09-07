import { Component, OnInit } from '@angular/core';
import { AdminHeader } from '../admin-header/admin-header';
import { AdminFooter } from '../admin-footer/admin-footer';
import { AdminSidebar } from '../admin-sidebar/admin-sidebar';
import { TestimonialService } from '../../../services/testimonial.service';
import { Testimonial } from '../../../types/testimonials.type';
import { TimeAgoPipe } from '../../../time-ago-pipe';

@Component({
  selector: 'app-admin-testimonials',
  imports: [AdminHeader, AdminFooter, AdminSidebar, TimeAgoPipe],
  templateUrl: './admin-testimonials.html',
  styleUrl: './admin-testimonials.css',
})
export class AdminTestimonials implements OnInit {
  testimonials: Testimonial[] = [];

  constructor(private testimonialService: TestimonialService) {}

  ngOnInit(): void {
    this.testimonialService.getAdminTestimonials().subscribe({
      next: (response) => {
        if (response.body) {
          this.testimonials = response.body.testimonials;
        }
      },
    });
  }
  get averageRating(): number {
    if (this.testimonials.length === 0) return 0;
    const totalRating = this.testimonials.reduce(
      (sum, testimonial) => sum + testimonial.rating,
      0
    );
    return totalRating / this.testimonials.length;
  }

  get approvedTestimonialsCount(): number {
    return this.testimonials.filter((testimonial) => testimonial.isApproved)
      .length;
  }

  deleteTestimonial(id: string) {
    this.testimonialService.deleteTestimonials(id).subscribe({
      next: (response) => {
        this.testimonials = this.testimonials.filter(
          (testimonial) => id !== testimonial._id
        );
      },
    });
  }

  get pendingTestimonialsCount(): number {
    return this.testimonials.filter((testimonial) => !testimonial.isApproved)
      .length;
  }
  approvedTestimonial(id: string) {
    this.testimonialService.approveTestimonials(id).subscribe({
      next: (response) => {
        this.testimonials = this.testimonials.filter(
          (testimonial) => id !== testimonial._id
        );
      },
    });
  }
}
