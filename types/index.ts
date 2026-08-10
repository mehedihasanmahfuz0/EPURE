export type CurrencyCode = "USD" | "EUR" | "GBP" | "JPY" | "INR";

export interface Money {
  amount: number;
  currency: CurrencyCode;
}

export type ProductStatus = "active" | "draft" | "archived";

export type Availability = "in_stock" | "low_stock" | "out_of_stock" | "pre_order";

export type BadgeKind = "new" | "sale" | "sold_out" | "best_seller" | "limited";

export interface ProductVariant {
  id: string;
  size: string;
  color: string;
  sku: string;
  price: Money;
  compareAtPrice?: Money;
  stock: number;
  available: boolean;
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  rating: number;
  title: string;
  content: string;
  createdAt: string;
  verified: boolean;
  helpfulVotes: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  description: string;
  details?: string[];
  categoryId: string;
  createdAt: string;
  rating: number;
  reviewCount: number;
  status: ProductStatus;
  availability: Availability;
  badge?: BadgeKind;
  price: Money;
  compareAtPrice?: Money;
  images: { src: string; alt: string }[];
  colors: string[];
  sizes: string[];
  tags: string[];
  isFeatured: boolean;
  isTrending: boolean;
  isNew: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image?: { src: string; alt: string };
  parentId?: string | null;
  children?: Category[];
  productCount?: number;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  image?: { src: string; alt: string };
  productIds: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
  size: string;
  color: string;
}

export interface CartLine {
  product: Product;
  size: string;
  color: string;
  quantity: number;
  lineTotal: Money;
}

export interface CartPayload {
  items: CartItem[];
  lines: CartLine[];
  subTotal: Money;
  shipping: Money;
  tax: Money;
  total: Money;
  coupon?: string;
}

export interface Profile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  joinedAt: string;
}

export interface Address {
  id: string;
  label: string;
  firstName: string;
  lastName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

export type OrderStatus =
  | "placed"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

export interface OrderItem {
  id: string;
  product: Product;
  size: string;
  color: string;
  quantity: number;
  unitPrice: Money;
}

export interface Order {
  id: string;
  placedAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subTotal: Money;
  shipping: Money;
  tax: Money;
  total: Money;
  shippingAddress: Address;
  tracking?: { carrier: string; number: string };
}

export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface PageResult<T> {
  data: T[];
  pagination: Pagination;
}

export interface ProductQuery {
  category?: string;
  search?: string;
  brand?: string[];
  colors?: string[];
  sizes?: string[];
  minPrice?: number;
  maxPrice?: number;
  availability?: Availability;
  rating?: number;
  onSale?: boolean;
  sort?: SortOption;
  page?: number;
  pageSize?: number;
  tag?: string;
}

export type SortOption =
  | "featured"
  | "newest"
  | "price-asc"
  | "price-desc"
  | "rating"
  | "popular";

export interface SearchSuggestion {
  term: string;
  type: "product" | "category" | "query";
}

export interface SearchResult {
  products: Product[];
  categories: Category[];
  suggestions: SearchSuggestion[];
  total: number;
}

export interface ReviewPage {
  reviews: ProductReview[];
  pagination: Pagination;
  summary: {
    average: number;
    total: number;
    distribution: Record<number, number>;
  };
}

export interface AuthUser {
  token: string;
  isAuthenticated: boolean;
  email?: string;
}

export interface FlashItem {
  id: string;
  productId: string;
  endsAt: string;
  startsAt: string;
  discountPercent: number;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  quote: string;
  avatar?: string;
  rating: number;
}

export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  cover: { src: string; alt: string };
  publishedAt: string;
  tag: string;
}