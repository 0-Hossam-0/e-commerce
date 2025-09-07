import { Component, OnDestroy, OnInit } from '@angular/core';
import { AdminHeader } from '../admin-header/admin-header';
import { AdminFooter } from '../admin-footer/admin-footer';
import { AdminSidebar } from '../admin-sidebar/admin-sidebar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Product } from '../../../types/product.type';
import { ObjectUrlPipe } from '../../../pipes/object-url.pipe';
import { ProductService } from '../../../services/product.service';

interface ImagePreview {
  url: string;
  file?: File;
}

@Component({
  selector: 'app-admin-products',
  imports: [
    AdminHeader,
    AdminFooter,
    AdminSidebar,
    CommonModule,
    FormsModule,
    ObjectUrlPipe,
  ],
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css',
})
export class AdminProducts implements OnInit, OnDestroy {
  showAddProductModal = false;
  showEditProductModal = false;

  private objectUrls: string[] = [];

  constructor(private productService: ProductService) {}

  getImageUrl(image: string | File): string {
    if (image instanceof File) {
      const url = URL.createObjectURL(image);
      this.objectUrls.push(url);
      return url;
    }
    return image;
  }

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (response) => {
        if (response.body) {
          this.products = response.body.products;
          console.log(this.products);
        }
      },
    });
  }
  ngOnDestroy() {
    this.objectUrls.forEach((url) => URL.revokeObjectURL(url));
    this.objectUrls = [];
  }
  products: Product[] = [
    {
      id: '1',
      title: 'Classic T-Shirt',
      categories: ['T-Shirts'],
      price: 180,
      stock: 25,
      description: 'A classic t-shirt',
      images: [],
      comments: [],
      rate: 0,
      slug: '',
    },
    {
      id: '2',
      title: 'Denim Jeans',
      categories: ['Pants'],
      price: 350,
      stock: 2,
      description: 'Comfortable denim jeans',
      images: [],
      comments: [],
      rate: 0,
      slug: '',
    },
    {
      id: '3',
      title: 'Summer Dress',
      categories: ['Dresses'],
      price: 420,
      stock: 0,
      description: 'Light summer dress',
      images: [],
      comments: [],
      rate: 0,
      slug: '',
    },
  ];
  newProduct: Product = {
    id: '',
    title: '',
    categories: [],
    price: 0,
    stock: 0,
    description: '',
    images: [],
    comments: [],
    rate: 0,
    slug: '',
  };
  editingProduct: Product = {
    id: '',
    title: '',
    categories: [],
    price: 0,
    stock: 0,
    description: '',
    images: [],
    comments: [],
    rate: 0,
    slug: '',
  };
  imagePreviewUrls: ImagePreview[] = [];
  selectedImages: File[] = [];
  previewImages: ImagePreview[] = [];

  get totalProducts() {
    return this.products.length;
  }

  get lowStockItems() {
    return this.products.filter((p) => p.stock > 0 && p.stock <= 5).length;
  }

  get outOfStockItems() {
    return this.products.filter((p) => p.stock === 0).length;
  }

  onSubmit() {
    const formData = new FormData();
    formData.append('title', this.newProduct.title);
    formData.append('categories', JSON.stringify(this.newProduct.categories));
    formData.append('price', this.newProduct.price.toString());
    formData.append('stock', this.newProduct.stock.toString());
    formData.append('description', this.newProduct.description);

    this.selectedImages.forEach((image) => {
      formData.append('images', image);
    });

    console.log('Saving product:', formData);
    this.showAddProductModal = false;
    this.resetForm();
  }

  onFileSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.selectedImages.push(file);
    }
  }

  onImagesSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      const files = Array.from(input.files);
      files.forEach((file) => {
        if (file.type.startsWith('image/')) {
          this.selectedImages.push(file);
          const reader = new FileReader();
          reader.onload = (e) => {
            if (e.target?.result) {
              this.previewImages.push({
                url: e.target.result as string,
                file: file,
              });
              this.imagePreviewUrls.push({
                url: e.target.result as string,
                file: file,
              });
            }
          };
          reader.readAsDataURL(file);
        }
      });
    }
  }

  removeImage(index: number) {
    this.previewImages.splice(index, 1);
    this.selectedImages.splice(index, 1);
    this.imagePreviewUrls.splice(index, 1);
  }

  deleteProduct(id: string) {
    this.productService.deleteProduct(id).subscribe({
      next: (response) => {
        this.products = this.products.filter((product) => product.id !== id);
        alert('Product Deleted Successfully');
      },
    });
  }

  editProduct(product: Product) {
    this.showEditProductModal = true;
    console.log('Editing product:', product);
  }

  openEditModal(product: Product) {
    this.editingProduct = { ...product };
    // Reset image arrays
    this.imagePreviewUrls = [];
    this.selectedImages = [];

    // Only add string URLs to preview
    if (this.editingProduct.images && this.editingProduct.images.length > 0) {
      this.imagePreviewUrls = this.editingProduct.images.map((img) =>
        typeof img === 'string' ? { url: img } : { url: '', file: img }
      );
    }
    this.showEditProductModal = true;
  }

  onEditImagesSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      const files = Array.from(input.files);
      files.forEach((file) => {
        if (file.type.startsWith('image/')) {
          this.selectedImages.push(file);
          const reader = new FileReader();
          reader.onload = (e) => {
            if (e.target?.result) {
              this.previewImages = [
                ...this.previewImages,
                { url: e.target.result as string, file: file },
              ];
            }
          };
          reader.readAsDataURL(file);
        }
      });
    }
  }

  removeEditImage(index: number) {
    this.imagePreviewUrls = this.imagePreviewUrls.filter((_, i) => i !== index);
    if (index < this.selectedImages.length) {
      this.selectedImages = this.selectedImages.filter((_, i) => i !== index);
    }
  }

  onEditSubmit() {
    const formData = new FormData();
    formData.append('title', this.editingProduct.title);
    formData.append(
      'categories',
      JSON.stringify(this.editingProduct.categories)
    );
    formData.append('price', this.editingProduct.price.toString());
    formData.append('stock', this.editingProduct.stock.toString());
    formData.append('description', this.editingProduct.description);

    this.selectedImages.forEach((image) => {
      formData.append('newImages', image);
    });

    if (this.editingProduct.images) {
      formData.append(
        'existingImages',
        JSON.stringify(this.editingProduct.images)
      );
    }

    console.log('Updating product:', formData);
    this.showEditProductModal = false;
    this.selectedImages = [];
  }

  private resetForm() {
    this.newProduct = {
      title: '',
      categories: [],
      price: 0,
      stock: 0,
      description: '',
      images: [],
      id: '',
      comments: [],
      rate: 0,
      slug: '',
    };
    this.imagePreviewUrls = [];
    this.selectedImages = [];
  }
}
