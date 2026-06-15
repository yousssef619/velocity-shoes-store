import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService, Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
  private readonly productService = inject(ProductService);
  private readonly cartService = inject(CartService);

  protected readonly bestSellers = this.productService.getProducts();

  protected newsletterEmail = '';
  protected newsletterSubscribed = false;

  addToCart(product: Product, event: Event) {
    event.stopPropagation(); // prevent card click navigation
    // Add default color and size
    const defaultColor = product.colors[0]?.name || 'Default';
    const defaultSize = product.sizes[0] || 42;
    this.cartService.addToCart(product, 1, defaultColor, defaultSize);
    
    // Simple custom notification/toast
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-4 right-4 z-50 bg-secondary text-white px-md py-sm rounded-xl shadow-xl flex items-center gap-sm transform translate-y-10 opacity-0 transition-all duration-300';
    toast.innerHTML = `<span class="material-symbols-outlined">check_circle</span> <span>Added ${product.name} to Cart</span>`;
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.classList.remove('translate-y-10', 'opacity-0');
    }, 10);
    
    setTimeout(() => {
      toast.classList.add('translate-y-10', 'opacity-0');
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  subscribeNewsletter(email: string, event: Event) {
    event.preventDefault();
    if (!email) return;
    this.newsletterEmail = email;
    this.newsletterSubscribed = true;
  }
}
