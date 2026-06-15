import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-contact',
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class ContactComponent {
  // Accordion active index state
  protected readonly activeFaqIndex = signal<number | null>(null);

  // Form Fields State
  protected readonly firstName = signal<string>('');
  protected readonly lastName = signal<string>('');
  protected readonly email = signal<string>('');
  protected readonly subject = signal<string>('Order Status');
  protected readonly message = signal<string>('');
  protected readonly formError = signal<string>('');

  protected readonly faqs = signal<FaqItem[]>([
    {
      question: 'How do I track my performance order?',
      answer: 'Once your order is dispatched, you will receive a confirmation email with a unique tracking number. You can use our real-time tracking tool on the Track Order page to monitor your shipment\'s journey to your doorstep.'
    },
    {
      question: 'What is your professional return policy?',
      answer: 'We offer a 30-day "Test Run" policy. If you aren\'t completely satisfied with the performance or fit of your gear, you can return it in any condition—even after a run—for a full refund or exchange.'
    },
    {
      question: 'Do you offer sizing for wider feet?',
      answer: 'Absolutely. Many of our technical silhouettes, including the Sonic Apex and Zenith Pure, are designed to accommodate standard athletic adjustments and have flexible weaves for wider performance.'
    }
  ]);

  toggleFaq(index: number) {
    if (this.activeFaqIndex() === index) {
      this.activeFaqIndex.set(null); // Collapse if clicked again
    } else {
      this.activeFaqIndex.set(index); // Expand clicked item
    }
  }

  updateFormField(field: string, event: Event) {
    const val = (event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).value;
    switch (field) {
      case 'firstName': this.firstName.set(val); break;
      case 'lastName': this.lastName.set(val); break;
      case 'email': this.email.set(val); break;
      case 'subject': this.subject.set(val); break;
      case 'message': this.message.set(val); break;
    }
    this.formError.set('');
  }

  dispatchMessage() {
    if (!this.firstName().trim() || !this.lastName().trim() || !this.email().trim() || !this.message().trim()) {
      this.formError.set('Please fill out all required fields before dispatching.');
      return;
    }

    // Success response toast notification
    const name = this.firstName().trim();
    this.showToast(`Message Dispatched! Thank you, ${name}.`);

    // Reset Form fields
    this.firstName.set('');
    this.lastName.set('');
    this.email.set('');
    this.subject.set('Order Status');
    this.message.set('');
    this.formError.set('');
  }

  private showToast(message: string) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 z-[9999] bg-secondary text-white px-md py-sm rounded-xl shadow-xl flex items-center gap-sm transform translate-y-10 opacity-0 transition-all duration-300';
    toast.innerHTML = `<span class="material-symbols-outlined">send</span> <span>${message}</span>`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.remove('translate-y-10', 'opacity-0');
    }, 10);
    
    setTimeout(() => {
      toast.classList.add('translate-y-10', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }
}
