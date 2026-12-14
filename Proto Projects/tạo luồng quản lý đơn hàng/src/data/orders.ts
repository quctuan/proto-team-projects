export type OrderStatus =
  | 'pending'
  | 'packing'
  | 'shipping'
  | 'completed'
  | 'cancelled'
  | 'returned';

export type SalesChannel = 'Website' | 'Shopee' | 'TikTok Shop' | 'Cửa hàng';

export type PaymentMethod = 'COD' | 'Chuyển khoản' | 'Ví MoMo' | 'Thẻ tín dụng';

export interface OrderItem {
  id: string;
  sku: string;
  name: string;
  variant: string;
  price: number;
  quantity: number;
}

export interface OrderTimelineEvent {
  id: string;
  time: string;
  title: string;
  actor: string;
}

export interface ShippingInfo {
  carrier: string;
  trackingCode: string;
  weightGram: number;
  estimatedDelivery: string;
  warehouse: string;
}

export interface ReturnInfo {
  reason: string;
  method: string;
  refundAmount: number;
  createdAt: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  address: string;
  channel: SalesChannel;
  paymentMethod: PaymentMethod;
  paymentStatus: 'paid' | 'unpaid' | 'refunded';
  status: OrderStatus;
  items: OrderItem[];
  shippingFee: number;
  discount: number;
  note?: string;
  shipping?: ShippingInfo;
  returnInfo?: ReturnInfo;
  timeline: OrderTimelineEvent[];
}

export interface CatalogProduct {
  id: string;
  sku: string;
  name: string;
  variant: string;
  price: number;
  stock: number;
}

export interface ShippingCarrier {
  id: string;
  name: string;
  code: string;
  fee: number;
  eta: string;
}

export const STATUS_META: Record<
  OrderStatus,
  { label: string; dotClass: string; badgeClass: string }
> = {
  pending: {
    label: 'Chờ xác nhận',
    dotClass: 'bg-amber-500',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  packing: {
    label: 'Đang đóng gói',
    dotClass: 'bg-blue-500',
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
  },
  shipping: {
    label: 'Đang giao',
    dotClass: 'bg-indigo-500',
    badgeClass: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  completed: {
    label: 'Hoàn tất',
    dotClass: 'bg-emerald-500',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  cancelled: {
    label: 'Đã hủy',
    dotClass: 'bg-neutral-400',
    badgeClass: 'bg-neutral-100 text-neutral-700 border-neutral-200',
  },
  returned: {
    label: 'Hoàn trả',
    dotClass: 'bg-rose-500',
    badgeClass: 'bg-rose-50 text-rose-800 border-rose-200',
  },
};

export const PAYMENT_STATUS_LABEL: Record<Order['paymentStatus'], string> = {
  paid: 'Đã thanh toán',
  unpaid: 'Chưa thanh toán',
  refunded: 'Đã hoàn tiền',
};

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'p-1',
    sku: 'AK-LINEN-M',
    name: 'Áo khoác Linen dáng rộng',
    variant: 'Be cát / Size M',
    price: 680000,
    stock: 24,
  },
  {
    id: 'p-2',
    sku: 'QT-SUONG-L',
    name: 'Quần tây ống suông cao cấp',
    variant: 'Đen tuyền / Size L',
    price: 520000,
    stock: 18,
  },
  {
    id: 'p-3',
    sku: 'AS-OXFORD-M',
    name: 'Áo sơ mi Oxford dài tay',
    variant: 'Trắng ngà / Size M',
    price: 420000,
    stock: 42,
  },
  {
    id: 'p-4',
    sku: 'TUI-DA-01',
    name: 'Túi đeo chéo da tối giản',
    variant: 'Nâu trầm / One size',
    price: 890000,
    stock: 11,
  },
  {
    id: 'p-5',
    sku: 'GIAY-LOAF-41',
    name: 'Giày Loafer da lộn',
    variant: 'Nâu hạt dẻ / Size 41',
    price: 1250000,
    stock: 7,
  },
];

export const SHIPPING_CARRIERS: ShippingCarrier[] = [
  {
    id: 'ghn',
    name: 'Giao Hàng Nhanh (GHN)',
    code: 'GHN',
    fee: 32000,
    eta: '1–2 ngày làm việc',
  },
  {
    id: 'ghtk',
    name: 'Giao Hàng Tiết Kiệm (GHTK)',
    code: 'GHTK',
    fee: 28000,
    eta: '2–3 ngày làm việc',
  },
  {
    id: 'vtp',
    name: 'Viettel Post',
    code: 'VTP',
    fee: 30000,
    eta: '2–3 ngày làm việc',
  },
  {
    id: 'jt',
    name: 'J&T Express',
    code: 'JT',
    fee: 29000,
    eta: '1–3 ngày làm việc',
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'DH-241208',
    createdAt: '14/12/2026 09:42',
    customerName: 'Nguyễn Minh Anh',
    customerPhone: '0912 345 678',
    address: '45 Lê Thánh Tôn, P. Bến Nghé, Q.1, TP. Hồ Chí Minh',
    channel: 'Website',
    paymentMethod: 'Chuyển khoản',
    paymentStatus: 'paid',
    status: 'pending',
    items: [
      {
        id: 'i-1',
        sku: 'AK-LINEN-M',
        name: 'Áo khoác Linen dáng rộng',
        variant: 'Be cát / Size M',
        price: 680000,
        quantity: 1,
      },
      {
        id: 'i-2',
        sku: 'AS-OXFORD-M',
        name: 'Áo sơ mi Oxford dài tay',
        variant: 'Trắng ngà / Size M',
        price: 420000,
        quantity: 2,
      },
    ],
    shippingFee: 0,
    discount: 100000,
    note: 'Giao giờ hành chính, gọi trước 15 phút.',
    timeline: [
      {
        id: 't-1',
        time: '14/12/2026 09:42',
        title: 'Đơn hàng được tạo từ Website',
        actor: 'Hệ thống',
      },
      {
        id: 't-2',
        time: '14/12/2026 09:43',
        title: 'Đã nhận thanh toán chuyển khoản',
        actor: 'Cổng VietQR',
      },
    ],
  },
  {
    id: 'DH-241207',
    createdAt: '14/12/2026 08:15',
    customerName: 'Trần Quốc Bảo',
    customerPhone: '0988 214 509',
    address: '112 Kim Mã, P. Kim Mã, Q. Ba Đình, Hà Nội',
    channel: 'Shopee',
    paymentMethod: 'COD',
    paymentStatus: 'unpaid',
    status: 'packing',
    items: [
      {
        id: 'i-3',
        sku: 'QT-SUONG-L',
        name: 'Quần tây ống suông cao cấp',
        variant: 'Đen tuyền / Size L',
        price: 520000,
        quantity: 2,
      },
    ],
    shippingFee: 32000,
    discount: 0,
    timeline: [
      {
        id: 't-3',
        time: '14/12/2026 08:15',
        title: 'Đơn hàng đồng bộ từ Shopee',
        actor: 'Hệ thống',
      },
      {
        id: 't-4',
        time: '14/12/2026 08:30',
        title: 'Đã xác nhận đơn và chuyển kho đóng gói',
        actor: 'Lê Thu Hà',
      },
    ],
  },
  {
    id: 'DH-241206',
    createdAt: '13/12/2026 16:20',
    customerName: 'Phạm Thảo Vy',
    customerPhone: '0905 771 320',
    address: '28 Nguyễn Văn Linh, P. Nam Dương, Q. Hải Châu, Đà Nẵng',
    channel: 'TikTok Shop',
    paymentMethod: 'Ví MoMo',
    paymentStatus: 'paid',
    status: 'shipping',
    items: [
      {
        id: 'i-4',
        sku: 'TUI-DA-01',
        name: 'Túi đeo chéo da tối giản',
        variant: 'Nâu trầm / One size',
        price: 890000,
        quantity: 1,
      },
    ],
    shippingFee: 28000,
    discount: 50000,
    shipping: {
      carrier: 'Giao Hàng Nhanh (GHN)',
      trackingCode: 'GHN8492014',
      weightGram: 650,
      estimatedDelivery: '15/12/2026',
      warehouse: 'Kho trung tâm TP.HCM',
    },
    timeline: [
      {
        id: 't-5',
        time: '13/12/2026 16:20',
        title: 'Đơn hàng đồng bộ từ TikTok Shop',
        actor: 'Hệ thống',
      },
      {
        id: 't-6',
        time: '13/12/2026 17:05',
        title: 'Đã xác nhận và đóng gói',
        actor: 'Lê Thu Hà',
      },
      {
        id: 't-7',
        time: '13/12/2026 18:40',
        title: 'Đã bàn giao cho GHN (GHN8492014)',
        actor: 'Kho TP.HCM',
      },
    ],
  },
  {
    id: 'DH-241205',
    createdAt: '12/12/2026 11:05',
    customerName: 'Hoàng Đức Thịnh',
    customerPhone: '0933 884 119',
    address: '89 Võ Văn Tần, P. Võ Thị Sáu, Q.3, TP. Hồ Chí Minh',
    channel: 'Website',
    paymentMethod: 'Thẻ tín dụng',
    paymentStatus: 'paid',
    status: 'completed',
    items: [
      {
        id: 'i-5',
        sku: 'GIAY-LOAF-41',
        name: 'Giày Loafer da lộn',
        variant: 'Nâu hạt dẻ / Size 41',
        price: 1250000,
        quantity: 1,
      },
    ],
    shippingFee: 0,
    discount: 0,
    shipping: {
      carrier: 'Viettel Post',
      trackingCode: 'VTP3019842',
      weightGram: 1100,
      estimatedDelivery: '13/12/2026',
      warehouse: 'Kho trung tâm TP.HCM',
    },
    timeline: [
      {
        id: 't-8',
        time: '12/12/2026 11:05',
        title: 'Đơn hàng được tạo từ Website',
        actor: 'Hệ thống',
      },
      {
        id: 't-9',
        time: '12/12/2026 14:15',
        title: 'Đã bàn giao cho Viettel Post',
        actor: 'Kho TP.HCM',
      },
      {
        id: 't-10',
        time: '13/12/2026 10:22',
        title: 'Giao hàng thành công',
        actor: 'Viettel Post',
      },
    ],
  },
  {
    id: 'DH-241204',
    createdAt: '11/12/2026 19:50',
    customerName: 'Đặng Ngọc Linh',
    customerPhone: '0971 602 884',
    address: '15 Trần Phú, P. Lộc Thọ, TP. Nha Trang, Khánh Hòa',
    channel: 'Cửa hàng',
    paymentMethod: 'COD',
    paymentStatus: 'unpaid',
    status: 'cancelled',
    items: [
      {
        id: 'i-6',
        sku: 'AS-OXFORD-M',
        name: 'Áo sơ mi Oxford dài tay',
        variant: 'Trắng ngà / Size M',
        price: 420000,
        quantity: 1,
      },
    ],
    shippingFee: 30000,
    discount: 0,
    timeline: [
      {
        id: 't-11',
        time: '11/12/2026 19:50',
        title: 'Đơn hàng được tạo tại cửa hàng',
        actor: 'Nguyễn Tuấn',
      },
      {
        id: 't-12',
        time: '11/12/2026 20:15',
        title: 'Đơn hàng đã hủy theo yêu cầu khách',
        actor: 'Nguyễn Tuấn',
      },
    ],
  },
];

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(amount) + ' ₫';
}

export function getOrderSubtotal(order: Pick<Order, 'items'>): number {
  return order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function getOrderTotal(order: Pick<Order, 'items' | 'shippingFee' | 'discount'>): number {
  return Math.max(0, getOrderSubtotal(order) + order.shippingFee - order.discount);
}

export function formatNow(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${dd}/${mm}/${yyyy} ${hh}:${min}`;
}
