import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Product } from '../../services/product.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent {
  protected readonly cartService = inject(CartService);

  // States
  protected readonly promoCode = signal<string>('');
  protected readonly promoDiscount = signal<number>(0); // Discount percentage
  protected readonly promoApplied = signal<boolean>(false);
  protected readonly promoError = signal<string>('');

  // Computations factoring in Promo Discount
  protected readonly discountAmount = computed(() => {
    const sub = this.cartService.subtotal();
    return Number((sub * (this.promoDiscount() / 100)).toFixed(2));
  });

  protected readonly currentSubtotal = computed(() => {
    return Math.max(0, this.cartService.subtotal() - this.discountAmount());
  });

  protected readonly currentTotal = computed(() => {
    return this.currentSubtotal() + this.cartService.shipping() + this.cartService.tax();
  });

  protected readonly freeShippingProgress = computed(() => {
    const sub = this.cartService.subtotal();
    return Math.min(100, (sub / 150) * 100);
  });

  protected readonly amountUntilFreeShipping = computed(() => {
    const sub = this.cartService.subtotal();
    return Math.max(0, 150.00 - sub);
  });

  // Accessories Complete Performance Kit
  protected readonly accessories = signal<Product[]>([
    {
      id: 'v-tech-socks',
      name: 'V-Tech Performance Socks',
      category: 'Accessories',
      price: 22.00,
      rating: 4.8,
      reviewsCount: 48,
      description: 'Technical performance crew socks with targeted compression zones and breathable mesh panels.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDrd1ViQjc7d-X87esI1Q5GHyD-llU1LsGL4lte766FhDTBPsLyda-k40gOHTYWZJOJtsLhIe_0rldks3N6xvVM2CDWUC5xAEzjy3mVlPRd1EL9oRmyvZmd0VPkYPANQKgVxsnerQQTX5s5L1LmxryGVAIWtDn17kVoW2NJdr6byHLHg5ylkPjzL5WgG3jp1zbLwUQVNVCX2C-Cv-eZKKNJxqWKSDI1iqzIlXCLH1ZUv1lPDkWypAvzW7wfRxshmExm-4WU5VKlo6w',
      images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDrd1ViQjc7d-X87esI1Q5GHyD-llU1LsGL4lte766FhDTBPsLyda-k40gOHTYWZJOJtsLhIe_0rldks3N6xvVM2CDWUC5xAEzjy3mVlPRd1EL9oRmyvZmd0VPkYPANQKgVxsnerQQTX5s5L1LmxryGVAIWtDn17kVoW2NJdr6byHLHg5ylkPjzL5WgG3jp1zbLwUQVNVCX2C-Cv-eZKKNJxqWKSDI1iqzIlXCLH1ZUv1lPDkWypAvzW7wfRxshmExm-4WU5VKlo6w'],
      colors: [{ name: 'Charcoal Grey', hex: '#7e7576' }],
      sizes: [42],
      specs: ['Compression zones', 'Breathable mesh']
    },
    {
      id: 'hydra-flex-flask',
      name: 'Hydra-Flex Flask',
      category: 'Accessories',
      price: 45.00,
      rating: 4.7,
      reviewsCount: 32,
      description: 'Sleek matte black insulated water bottle with minimalist Velocity branding.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjcyCXFJRjHlKF5DvzBscIfZiVHsrncmT-98OKFj2ehpAUJwXD7lZGocUGXL0ddE4KfRz-Rd_SqDI8YP5jlIrVYq0mqyTvId24uzswWsN9n9-ebAsKteu6vm3JNqwSHaGHoHVdO0H4hUilmTEs4rpx7qQKIuABu14mAUZhJEjHkfzkw8kQj2Y2Z_9vRG0wcU-ZLFoorbeowDplM38dLAcwl_MKxU3Hcwpkpbs2Oqr4_r2DlmDATGNJmLjGn7NPpHB3vFOnbH9tQbw',
      images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDjcyCXFJRjHlKF5DvzBscIfZiVHsrncmT-98OKFj2ehpAUJwXD7lZGocUGXL0ddE4KfRz-Rd_SqDI8YP5jlIrVYq0mqyTvId24uzswWsN9n9-ebAsKteu6vm3JNqwSHaGHoHVdO0H4hUilmTEs4rpx7qQKIuABu14mAUZhJEjHkfzkw8kQj2Y2Z_9vRG0wcU-ZLFoorbeowDplM38dLAcwl_MKxU3Hcwpkpbs2Oqr4_r2DlmDATGNJmLjGn7NPpHB3vFOnbH9tQbw'],
      colors: [{ name: 'Matte Black', hex: '#000000' }],
      sizes: [1],
      specs: ['Double-wall insulation', 'Leak-proof']
    },
    {
      id: 'aero-breeze-cap',
      name: 'Aero-Breeze Tech Cap',
      category: 'Accessories',
      price: 35.00,
      rating: 4.9,
      reviewsCount: 21,
      description: 'Sleek lightweight black running cap with moisture-wicking fabric and laser-cut ventilation.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_CuHHYLqgERjJdgn88_zHeh5zrrXLYMvbTeMh3Sx7TQXRYT7w4KZymfJa5E1fXAIvg81Bbxh_EV7pyF3WdXGruUZsZeUseqKhK76_7C1f4Yk0NweLDkQMNmy3gE4enEl_eVe3bOwpGIfHt58Za65WjkIeP9SMQsu0tqWqCGsfz9b85GmPXGKFsB5YSEiGndDMmLs6TmX8QYkUqNsI6A-uXT5dJAvJdiHDlSMWYPmdPOBIs8McTcBUAUP8XLEISG5K4EzqdbkuYxE',
      images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuC_CuHHYLqgERjJdgn88_zHeh5zrrXLYMvbTeMh3Sx7TQXRYT7w4KZymfJa5E1fXAIvg81Bbxh_EV7pyF3WdXGruUZsZeUseqKhK76_7C1f4Yk0NweLDkQMNmy3gE4enEl_eVe3bOwpGIfHt58Za65WjkIeP9SMQsu0tqWqCGsfz9b85GmPXGKFsB5YSEiGndDMmLs6TmX8QYkUqNsI6A-uXT5dJAvJdiHDlSMWYPmdPOBIs8McTcBUAUP8XLEISG5K4EzqdbkuYxE'],
      colors: [{ name: 'Core Onyx', hex: '#1b1b1d' }],
      sizes: [1],
      specs: ['Moisture-wicking', 'Laser-cut ventilation']
    },
    {
      id: 'precision-care-kit',
      name: 'Precision Care Kit',
      category: 'Accessories',
      price: 28.00,
      rating: 4.6,
      reviewsCount: 15,
      description: 'High-quality shoe cleaning kit featuring a wooden-handled brush and professional cleaning solution.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD92_j1DIAahQPGLAnPt2A5I1_uirC96ctgcC500VyiYQNRrTUwknKIrp6-SnF24Y5KFTJkC1kyb6zzwfjoCbStm4sV02AuhV87QipSOA8VGOErrgmEdfOnu8ODTllTKSqJrxgdxnQYizDdttf9bt6GqBV66oXauBNzQQHTKQrkU0tVxb7z0MjsDbpiKQBs9wi4ad2DlQ-8qeup4GaEPiF_2IWzfZngsdWW6us-eRJ64soK0ItjnsLl8CfHQp5rxVFB9tx3MrPf6Cc',
      images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuD92_j1DIAahQPGLAnPt2A5I1_uirC96ctgcC500VyiYQNRrTUwknKIrp6-SnF24Y5KFTJkC1kyb6zzwfjoCbStm4sV02AuhV87QipSOA8VGOErrgmEdfOnu8ODTllTKSqJrxgdxnQYizDdttf9bt6GqBV66oXauBNzQQHTKQrkU0tVxb7z0MjsDbpiKQBs9wi4ad2DlQ-8qeup4GaEPiF_2IWzfZngsdWW6us-eRJ64soK0ItjnsLl8CfHQp5rxVFB9tx3MrPf6Cc'],
      colors: [{ name: 'Wood Finish', hex: '#dcd9dc' }],
      sizes: [1],
      specs: ['Wooden brush', 'Cleaning foam']
    }
  ]);

  updateQuantity(id: string, delta: number, currentQty: number) {
    const newQty = currentQty + delta;
    this.cartService.updateQuantity(id, newQty);
  }

  removeItem(id: string) {
    this.cartService.removeFromCart(id);
    this.showToast('Item removed from cart');
  }

  quickAddAccessory(accessory: Product) {
    const defaultColor = accessory.colors[0]?.name || 'Default';
    const defaultSize = accessory.sizes[0] || 1;
    this.cartService.addToCart(accessory, 1, defaultColor, defaultSize);
    this.showToast(`Added ${accessory.name} to Cart`);
  }

  onPromoInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.promoCode.set(val.trim());
    this.promoError.set('');
  }

  applyPromo() {
    const code = this.promoCode().toUpperCase();
    if (!code) return;

    if (code === 'VELOCITY10') {
      this.promoDiscount.set(10);
      this.promoApplied.set(true);
      this.promoError.set('');
      this.showToast('Promo Code applied: 10% OFF!');
    } else if (code === 'PERFORMANCE20') {
      this.promoDiscount.set(20);
      this.promoApplied.set(true);
      this.promoError.set('');
      this.showToast('Promo Code applied: 20% OFF!');
    } else {
      this.promoError.set('Invalid promo code');
      this.promoApplied.set(false);
      this.promoDiscount.set(0);
    }
  }

  private showToast(message: string) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 z-[9999] bg-secondary text-white px-md py-sm rounded-xl shadow-xl flex items-center gap-sm transform translate-y-10 opacity-0 transition-all duration-300';
    toast.innerHTML = `<span class="material-symbols-outlined">check_circle</span> <span>${message}</span>`;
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
