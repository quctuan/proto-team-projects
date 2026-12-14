import React, { useMemo, useState } from 'react';
import {
  CATALOG_PRODUCTS,
  INITIAL_ORDERS,
  Order,
  OrderItem,
  OrderStatus,
  PAYMENT_STATUS_LABEL,
  PaymentMethod,
  SHIPPING_CARRIERS,
  STATUS_META,
  SalesChannel,
  formatCurrency,
  formatNow,
  getOrderSubtotal,
  getOrderTotal,
} from './data/orders';
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  ChevronRightIcon,
  PackageIcon,
  PlusIcon,
  PrinterIcon,
  RotateCcwIcon,
  SearchIcon,
  TrashIcon,
  TruckIcon,
  XIcon,
} from './components/Icons';

type ScreenId =
  | 'orders-list'
  | 'create-order'
  | 'order-detail'
  | 'shipping-dispatch'
  | 'return-refund';

const STATUS_TABS: { key: 'all' | OrderStatus; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'pending', label: 'Chờ xác nhận' },
  { key: 'packing', label: 'Đang đóng gói' },
  { key: 'shipping', label: 'Đang giao' },
  { key: 'completed', label: 'Hoàn tất' },
  { key: 'returned', label: 'Hoàn trả' },
  { key: 'cancelled', label: 'Đã hủy' },
];

const CHANNELS: ('all' | SalesChannel)[] = [
  'all',
  'Website',
  'Shopee',
  'TikTok Shop',
  'Cửa hàng',
];

function StatusBadge({ status }: { status: OrderStatus }) {
  const meta = STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${meta.badgeClass}`}
    >
      <span className={`size-1.5 rounded-full ${meta.dotClass}`} />
      {meta.label}
    </span>
  );
}

export default function App() {
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [screen, setScreen] = useState<ScreenId>('orders-list');
  const [activeOrderId, setActiveOrderId] = useState<string>(INITIAL_ORDERS[0].id);

  // List filters
  const [statusFilter, setStatusFilter] = useState<'all' | OrderStatus>('all');
  const [channelFilter, setChannelFilter] = useState<'all' | SalesChannel>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Feedback & dialogs
  const [toast, setToast] = useState<string | null>(null);
  const [cancelDialogOrderId, setCancelDialogOrderId] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState('Khách hàng yêu cầu hủy');

  // Create order form state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [newChannel, setNewChannel] = useState<SalesChannel>('Website');
  const [newPaymentMethod, setNewPaymentMethod] = useState<PaymentMethod>('COD');
  const [newNote, setNewNote] = useState('');
  const [draftItems, setDraftItems] = useState<OrderItem[]>([
    {
      id: 'draft-1',
      sku: CATALOG_PRODUCTS[0].sku,
      name: CATALOG_PRODUCTS[0].name,
      variant: CATALOG_PRODUCTS[0].variant,
      price: CATALOG_PRODUCTS[0].price,
      quantity: 1,
    },
  ]);
  const [formError, setFormError] = useState<string | null>(null);

  // Shipping dispatch form state
  const [selectedCarrierId, setSelectedCarrierId] = useState(SHIPPING_CARRIERS[0].id);
  const [packageWeight, setPackageWeight] = useState('650');
  const [warehouse, setWarehouse] = useState('Kho trung tâm TP.HCM');

  // Return/refund form state
  const [returnReason, setReturnReason] = useState('Sản phẩm bị lỗi kỹ thuật');
  const [refundMethod, setRefundMethod] = useState('Hoàn về tài khoản ngân hàng');

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3200);
  };

  const activeOrder = useMemo(
    () => orders.find((o) => o.id === activeOrderId) ?? orders[0],
    [orders, activeOrderId]
  );

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      if (statusFilter !== 'all' && order.status !== statusFilter) return false;
      if (channelFilter !== 'all' && order.channel !== channelFilter) return false;
      if (!q) return true;
      return (
        order.id.toLowerCase().includes(q) ||
        order.customerName.toLowerCase().includes(q) ||
        order.customerPhone.replace(/\s+/g, '').includes(q.replace(/\s+/g, ''))
      );
    });
  }, [orders, statusFilter, channelFilter, searchQuery]);

  const countsByStatus = useMemo(() => {
    const counts: Record<string, number> = { all: orders.length };
    for (const o of orders) {
      counts[o.status] = (counts[o.status] || 0) + 1;
    }
    return counts;
  }, [orders]);

  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== 'cancelled' && o.status !== 'returned')
        .reduce((sum, o) => sum + getOrderTotal(o), 0),
    [orders]
  );

  const openOrderDetail = (orderId: string) => {
    setActiveOrderId(orderId);
    setScreen('order-detail');
  };

  const updateOrder = (orderId: string, updater: (order: Order) => Order) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updater(o) : o)));
  };

  const handleConfirmOrder = (orderId: string) => {
    updateOrder(orderId, (o) => ({
      ...o,
      status: 'packing',
      timeline: [
        ...o.timeline,
        {
          id: `t-${Date.now()}`,
          time: formatNow(),
          title: 'Đã xác nhận đơn và chuyển kho đóng gói',
          actor: 'Quản trị viên',
        },
      ],
    }));
    showToast(`Đã xác nhận đơn ${orderId}`);
  };

  const handleMarkCompleted = (orderId: string) => {
    updateOrder(orderId, (o) => ({
      ...o,
      status: 'completed',
      paymentStatus: 'paid',
      timeline: [
        ...o.timeline,
        {
          id: `t-${Date.now()}`,
          time: formatNow(),
          title: 'Xác nhận giao hàng thành công',
          actor: 'Quản trị viên',
        },
      ],
    }));
    showToast(`Đơn ${orderId} đã hoàn tất`);
  };

  const handleConfirmCancel = () => {
    if (!cancelDialogOrderId) return;
    const id = cancelDialogOrderId;
    updateOrder(id, (o) => ({
      ...o,
      status: 'cancelled',
      timeline: [
        ...o.timeline,
        {
          id: `t-${Date.now()}`,
          time: formatNow(),
          title: `Đã hủy đơn (${cancelReason})`,
          actor: 'Quản trị viên',
        },
      ],
    }));
    setCancelDialogOrderId(null);
    showToast(`Đã hủy đơn ${id}`);
  };

  const handleBulkConfirm = () => {
    const pendingSelected = selectedIds.filter((id) => {
      const found = orders.find((o) => o.id === id);
      return found?.status === 'pending';
    });
    if (pendingSelected.length === 0) {
      showToast('Không có đơn chờ xác nhận trong mục đã chọn');
      return;
    }
    setOrders((prev) =>
      prev.map((o) =>
        pendingSelected.includes(o.id)
          ? {
              ...o,
              status: 'packing',
              timeline: [
                ...o.timeline,
                {
                  id: `t-${Date.now()}-${o.id}`,
                  time: formatNow(),
                  title: 'Đã xác nhận hàng loạt',
                  actor: 'Quản trị viên',
                },
              ],
            }
          : o
      )
    );
    setSelectedIds([]);
    showToast(`Đã xác nhận ${pendingSelected.length} đơn hàng`);
  };

  const handleCreateOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setFormError('Vui lòng nhập đầy đủ họ tên, số điện thoại và địa chỉ giao hàng.');
      return;
    }
    if (draftItems.length === 0) {
      setFormError('Vui lòng thêm ít nhất một sản phẩm vào đơn hàng.');
      return;
    }
    setFormError(null);
    const nextNum = 241209 + orders.length;
    const newId = `DH-${nextNum}`;
    const newOrder: Order = {
      id: newId,
      createdAt: formatNow(),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      address: customerAddress.trim(),
      channel: newChannel,
      paymentMethod: newPaymentMethod,
      paymentStatus: newPaymentMethod === 'COD' ? 'unpaid' : 'paid',
      status: 'pending',
      items: draftItems,
      shippingFee: 30000,
      discount: 0,
      note: newNote.trim() || undefined,
      timeline: [
        {
          id: `t-${Date.now()}`,
          time: formatNow(),
          title: `Đơn hàng được tạo từ ${newChannel}`,
          actor: 'Quản trị viên',
        },
      ],
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    setNewNote('');
    setActiveOrderId(newId);
    setScreen('order-detail');
    showToast(`Đã tạo đơn hàng ${newId}`);
  };

  const handleDispatchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOrder) return;
    const carrier =
      SHIPPING_CARRIERS.find((c) => c.id === selectedCarrierId) ?? SHIPPING_CARRIERS[0];
    const trackingCode = `${carrier.code}${Math.floor(1000000 + Math.random() * 9000000)}`;
    updateOrder(activeOrder.id, (o) => ({
      ...o,
      status: 'shipping',
      shippingFee: carrier.fee,
      shipping: {
        carrier: carrier.name,
        trackingCode,
        weightGram: Number(packageWeight) || 500,
        estimatedDelivery: carrier.eta,
        warehouse,
      },
      timeline: [
        ...o.timeline,
        {
          id: `t-${Date.now()}`,
          time: formatNow(),
          title: `Đã bàn giao cho ${carrier.code} (${trackingCode})`,
          actor: warehouse,
        },
      ],
    }));
    setScreen('order-detail');
    showToast(`Đã tạo vận đơn ${trackingCode}`);
  };

  const handleReturnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeOrder) return;
    const refundAmount = getOrderTotal(activeOrder);
    updateOrder(activeOrder.id, (o) => ({
      ...o,
      status: 'returned',
      paymentStatus: o.paymentStatus === 'paid' ? 'refunded' : o.paymentStatus,
      returnInfo: {
        reason: returnReason,
        method: refundMethod,
        refundAmount,
        createdAt: formatNow(),
      },
      timeline: [
        ...o.timeline,
        {
          id: `t-${Date.now()}`,
          time: formatNow(),
          title: `Tạo hoàn trả (${returnReason})`,
          actor: 'Quản trị viên',
        },
      ],
    }));
    setScreen('order-detail');
    showToast(`Đã ghi nhận hoàn trả cho đơn ${activeOrder.id}`);
  };

  const addProductToDraft = (productId: string) => {
    const product = CATALOG_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    setDraftItems((prev) => {
      const existing = prev.find((i) => i.sku === product.sku);
      if (existing) {
        return prev.map((i) =>
          i.sku === product.sku ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: `draft-${Date.now()}`,
          sku: product.sku,
          name: product.name,
          variant: product.variant,
          price: product.price,
          quantity: 1,
        },
      ];
    });
  };

  const draftSubtotal = draftItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="flex h-dvh flex-col bg-muted/40 text-foreground antialiased">
      {/* Top App Bar */}
      <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between border-b border-border bg-background px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setScreen('orders-list')}
            className="flex items-center gap-2 rounded-md px-1.5 py-1 text-sm font-semibold tracking-tight text-foreground transition-transform active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <PackageIcon size={16} />
            </span>
            <span>Quản lý đơn hàng</span>
          </button>

          {screen !== 'orders-list' && (
            <nav aria-label="Điều hướng" className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:flex">
              <ChevronRightIcon size={14} />
              {screen === 'create-order' && <span className="font-medium text-foreground">Tạo đơn mới</span>}
              {screen === 'order-detail' && (
                <span className="font-medium text-foreground tabular-nums">{activeOrder?.id}</span>
              )}
              {screen === 'shipping-dispatch' && (
                <>
                  <button
                    type="button"
                    onClick={() => setScreen('order-detail')}
                    className="hover:text-foreground tabular-nums"
                  >
                    {activeOrder?.id}
                  </button>
                  <ChevronRightIcon size={14} />
                  <span className="font-medium text-foreground">Điều phối vận chuyển</span>
                </>
              )}
              {screen === 'return-refund' && (
                <>
                  <button
                    type="button"
                    onClick={() => setScreen('order-detail')}
                    className="hover:text-foreground tabular-nums"
                  >
                    {activeOrder?.id}
                  </button>
                  <ChevronRightIcon size={14} />
                  <span className="font-medium text-foreground">Xử lý hoàn trả</span>
                </>
              )}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-2">
          {screen === 'orders-list' && (
            <button
              type="button"
              onClick={() => {
                setFormError(null);
                setScreen('create-order');
              }}
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-sm font-medium text-primary-foreground transition-transform hover:opacity-90 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <PlusIcon size={15} />
              <span>Tạo đơn mới</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-6xl">
          {/* SCREEN 1: ORDERS LIST */}
          {screen === 'orders-list' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-balance text-2xl font-semibold tracking-tight">Đơn hàng</h1>
                <div className="text-sm text-muted-foreground tabular-nums">
                  {orders.length} đơn hàng
                </div>
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                <div className="rounded-lg border border-border bg-card p-4">
                  <div className="text-xs font-medium text-muted-foreground">Doanh thu ghi nhận</div>
                  <div className="mt-1.5 text-xl font-semibold tracking-tight tabular-nums">
                    {formatCurrency(totalRevenue)}
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-card p-4">
                  <div className="text-xs font-medium text-muted-foreground">Chờ xác nhận</div>
                  <div className="mt-1.5 text-xl font-semibold tracking-tight tabular-nums">
                    {countsByStatus.pending ?? 0}
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-card p-4">
                  <div className="text-xs font-medium text-muted-foreground">Đang giao</div>
                  <div className="mt-1.5 text-xl font-semibold tracking-tight tabular-nums">
                    {countsByStatus.shipping ?? 0}
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-card p-4">
                  <div className="text-xs font-medium text-muted-foreground">Hoàn tất</div>
                  <div className="mt-1.5 text-xl font-semibold tracking-tight tabular-nums">
                    {countsByStatus.completed ?? 0}
                  </div>
                </div>
              </div>

              {/* Table Card */}
              <div className="overflow-hidden rounded-lg border border-border bg-card">
                {/* Status Tabs */}
                <div className="flex items-center gap-1 overflow-x-auto border-b border-border px-3 pt-2">
                  {STATUS_TABS.map((tab) => {
                    const active = statusFilter === tab.key;
                    const count = countsByStatus[tab.key] ?? 0;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setStatusFilter(tab.key)}
                        className={`relative flex shrink-0 items-center gap-1.5 px-3 pb-2.5 pt-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          active
                            ? 'text-foreground after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-primary'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <span>{tab.label}</span>
                        <span className="rounded-full bg-muted px-1.5 py-0.5 text-xs tabular-nums text-muted-foreground">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-3">
                  <div className="relative min-w-[220px] flex-1 max-w-sm">
                    <SearchIcon
                      size={15}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm mã đơn, tên khách, SĐT…"
                      className="h-9 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Lọc theo kênh bán"
                      value={channelFilter}
                      onChange={(e) => setChannelFilter(e.target.value as 'all' | SalesChannel)}
                      className="h-9 rounded-md border border-input bg-background px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {CHANNELS.map((ch) => (
                        <option key={ch} value={ch}>
                          {ch === 'all' ? 'Tất cả kênh bán' : ch}
                        </option>
                      ))}
                    </select>

                    {selectedIds.length > 0 && (
                      <button
                        type="button"
                        onClick={handleBulkConfirm}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-secondary px-3 text-sm font-medium text-secondary-foreground transition-transform hover:bg-accent active:scale-[0.96]"
                      >
                        <CheckCircleIcon size={15} />
                        <span>Xác nhận ({selectedIds.length})</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Orders Table */}
                {filteredOrders.length === 0 ? (
                  <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
                    <p className="text-sm font-medium text-foreground">Không tìm thấy đơn hàng phù hợp</p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatusFilter('all');
                        setChannelFilter('all');
                        setSearchQuery('');
                      }}
                      className="h-9 rounded-md border border-border bg-background px-3.5 text-sm font-medium text-foreground hover:bg-accent active:scale-[0.96]"
                    >
                      Xóa bộ lọc
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                      <thead>
                        <tr className="border-b border-border bg-muted/40 text-xs font-medium text-muted-foreground">
                          <th className="w-10 px-4 py-3">
                            <input
                              type="checkbox"
                              aria-label="Chọn tất cả"
                              checked={
                                filteredOrders.length > 0 &&
                                selectedIds.length === filteredOrders.length
                              }
                              onChange={(e) =>
                                setSelectedIds(
                                  e.target.checked ? filteredOrders.map((o) => o.id) : []
                                )
                              }
                              className="size-4 rounded border-input accent-primary"
                            />
                          </th>
                          <th className="px-4 py-3">Mã đơn</th>
                          <th className="px-4 py-3">Khách hàng</th>
                          <th className="px-4 py-3">Kênh</th>
                          <th className="px-4 py-3">Thanh toán</th>
                          <th className="px-4 py-3 text-right">Tổng tiền</th>
                          <th className="px-4 py-3">Trạng thái</th>
                          <th className="px-4 py-3 text-right">Thao tác</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {filteredOrders.map((order) => {
                          const checked = selectedIds.includes(order.id);
                          return (
                            <tr
                              key={order.id}
                              onClick={() => openOrderDetail(order.id)}
                              className="cursor-pointer transition-colors hover:bg-muted/40"
                            >
                              <td
                                className="px-4 py-3"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <input
                                  type="checkbox"
                                  aria-label={`Chọn đơn ${order.id}`}
                                  checked={checked}
                                  onChange={(e) =>
                                    setSelectedIds((prev) =>
                                      e.target.checked
                                        ? [...prev, order.id]
                                        : prev.filter((id) => id !== order.id)
                                    )
                                  }
                                  className="size-4 rounded border-input accent-primary"
                                />
                              </td>
                              <td className="px-4 py-3">
                                <div className="font-medium text-foreground tabular-nums">
                                  {order.id}
                                </div>
                                <div className="text-xs text-muted-foreground tabular-nums">
                                  {order.createdAt}
                                </div>
                              </td>
                              <td className="px-4 py-3">
                                <div className="font-medium text-foreground">
                                  {order.customerName}
                                </div>
                                <div className="text-xs text-muted-foreground tabular-nums">
                                  {order.customerPhone}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-muted-foreground">{order.channel}</td>
                              <td className="px-4 py-3">
                                <div className="text-foreground">{order.paymentMethod}</div>
                                <div className="text-xs text-muted-foreground">
                                  {PAYMENT_STATUS_LABEL[order.paymentStatus]}
                                </div>
                              </td>
                              <td className="px-4 py-3 text-right font-medium tabular-nums">
                                {formatCurrency(getOrderTotal(order))}
                              </td>
                              <td className="px-4 py-3">
                                <StatusBadge status={order.status} />
                              </td>
                              <td
                                className="px-4 py-3 text-right"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  type="button"
                                  onClick={() => openOrderDetail(order.id)}
                                  className="inline-flex h-8 items-center rounded-md border border-border bg-background px-2.5 text-xs font-medium text-foreground hover:bg-accent active:scale-[0.96]"
                                >
                                  Chi tiết
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SCREEN 2: CREATE ORDER */}
          {screen === 'create-order' && (
            <form onSubmit={handleCreateOrderSubmit} className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setScreen('orders-list')}
                    className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-accent active:scale-[0.96]"
                    aria-label="Quay lại danh sách"
                  >
                    <ArrowLeftIcon size={16} />
                  </button>
                  <h1 className="text-balance text-2xl font-semibold tracking-tight">
                    Tạo đơn hàng mới
                  </h1>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                  {/* Customer Info */}
                  <section className="rounded-lg border border-border bg-card p-5">
                    <h2 className="text-base font-semibold">Thông tin khách hàng</h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                          Họ và tên
                        </label>
                        <input
                          type="text"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder="Nguyễn Văn An"
                          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                          Số điện thoại
                        </label>
                        <input
                          type="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="0912 345 678"
                          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                          Địa chỉ giao hàng
                        </label>
                        <input
                          type="text"
                          value={customerAddress}
                          onChange={(e) => setCustomerAddress(e.target.value)}
                          placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành"
                          className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                      </div>
                    </div>
                  </section>

                  {/* Products */}
                  <section className="rounded-lg border border-border bg-card p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-base font-semibold">Sản phẩm</h2>
                      <select
                        aria-label="Thêm sản phẩm"
                        defaultValue=""
                        onChange={(e) => {
                          if (e.target.value) {
                            addProductToDraft(e.target.value);
                            e.target.value = '';
                          }
                        }}
                        className="h-9 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="" disabled>
                          + Thêm sản phẩm từ kho
                        </option>
                        {CATALOG_PRODUCTS.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} ({formatCurrency(p.price)})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="mt-4 divide-y divide-border">
                      {draftItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex flex-wrap items-center justify-between gap-3 py-3"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="font-medium text-foreground">{item.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {item.variant} · {item.sku}
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center rounded-md border border-input">
                              <button
                                type="button"
                                onClick={() =>
                                  setDraftItems((prev) =>
                                    prev.map((i) =>
                                      i.id === item.id
                                        ? { ...i, quantity: Math.max(1, i.quantity - 1) }
                                        : i
                                    )
                                  )
                                }
                                className="h-8 w-8 text-sm hover:bg-accent"
                              >
                                −
                              </button>
                              <span className="w-8 text-center text-sm tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  setDraftItems((prev) =>
                                    prev.map((i) =>
                                      i.id === item.id
                                        ? { ...i, quantity: i.quantity + 1 }
                                        : i
                                    )
                                  )
                                }
                                className="h-8 w-8 text-sm hover:bg-accent"
                              >
                                +
                              </button>
                            </div>
                            <div className="w-28 text-right text-sm font-medium tabular-nums">
                              {formatCurrency(item.price * item.quantity)}
                            </div>
                            <button
                              type="button"
                              aria-label={`Xóa ${item.name}`}
                              onClick={() =>
                                setDraftItems((prev) => prev.filter((i) => i.id !== item.id))
                              }
                              className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-destructive"
                            >
                              <TrashIcon size={15} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Right Summary */}
                <div className="space-y-6">
                  <section className="rounded-lg border border-border bg-card p-5 space-y-4">
                    <h2 className="text-base font-semibold">Thanh toán & Kênh bán</h2>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                        Kênh bán hàng
                      </label>
                      <select
                        value={newChannel}
                        onChange={(e) => setNewChannel(e.target.value as SalesChannel)}
                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                      >
                        <option value="Website">Website</option>
                        <option value="Shopee">Shopee</option>
                        <option value="TikTok Shop">TikTok Shop</option>
                        <option value="Cửa hàng">Cửa hàng</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                        Phương thức thanh toán
                      </label>
                      <select
                        value={newPaymentMethod}
                        onChange={(e) => setNewPaymentMethod(e.target.value as PaymentMethod)}
                        className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                      >
                        <option value="COD">Thanh toán khi nhận hàng (COD)</option>
                        <option value="Chuyển khoản">Chuyển khoản ngân hàng</option>
                        <option value="Ví MoMo">Ví MoMo</option>
                        <option value="Thẻ tín dụng">Thẻ tín dụng</option>
                      </select>
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                        Ghi chú giao hàng
                      </label>
                      <textarea
                        rows={2}
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        placeholder="Ví dụ: Giao giờ hành chính"
                        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </div>

                    <div className="space-y-2 border-t border-border pt-4 text-sm">
                      <div className="flex justify-between text-muted-foreground">
                        <span>Tạm tính</span>
                        <span className="tabular-nums">{formatCurrency(draftSubtotal)}</span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>Phí vận chuyển</span>
                        <span className="tabular-nums">{formatCurrency(30000)}</span>
                      </div>
                      <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
                        <span>Tổng thanh toán</span>
                        <span className="tabular-nums">
                          {formatCurrency(draftSubtotal + 30000)}
                        </span>
                      </div>
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-destructive">
                        {formError}
                      </p>
                    )}

                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setScreen('orders-list')}
                        className="h-9 flex-1 rounded-md border border-border bg-background text-sm font-medium hover:bg-accent active:scale-[0.96]"
                      >
                        Hủy
                      </button>
                      <button
                        type="submit"
                        className="h-9 flex-1 rounded-md bg-primary text-sm font-medium text-primary-foreground hover:opacity-90 active:scale-[0.96]"
                      >
                        Tạo đơn hàng
                      </button>
                    </div>
                  </section>
                </div>
              </div>
            </form>
          )}

          {/* SCREEN 3: ORDER DETAIL */}
          {screen === 'order-detail' && activeOrder && (
            <div className="space-y-6">
              {/* Header + Primary Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setScreen('orders-list')}
                    className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-accent active:scale-[0.96]"
                    aria-label="Quay lại danh sách"
                  >
                    <ArrowLeftIcon size={16} />
                  </button>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h1 className="text-balance text-2xl font-semibold tracking-tight tabular-nums">
                      {activeOrder.id}
                    </h1>
                    <StatusBadge status={activeOrder.status} />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => showToast(`Đã gửi lệnh in phiếu ${activeOrder.id}`)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-sm font-medium hover:bg-accent active:scale-[0.96]"
                  >
                    <PrinterIcon size={15} />
                    <span>In phiếu</span>
                  </button>

                  {activeOrder.status === 'pending' && (
                    <>
                      <button
                        type="button"
                        onClick={() => setCancelDialogOrderId(activeOrder.id)}
                        className="inline-flex h-9 items-center rounded-md border border-border bg-background px-3 text-sm font-medium text-destructive hover:bg-destructive/10 active:scale-[0.96]"
                      >
                        Hủy đơn
                      </button>
                      <button
                        type="button"
                        onClick={() => handleConfirmOrder(activeOrder.id)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-sm font-medium text-primary-foreground hover:opacity-90 active:scale-[0.96]"
                      >
                        <CheckCircleIcon size={15} />
                        <span>Xác nhận đơn</span>
                      </button>
                    </>
                  )}

                  {activeOrder.status === 'packing' && (
                    <>
                      <button
                        type="button"
                        onClick={() => setCancelDialogOrderId(activeOrder.id)}
                        className="inline-flex h-9 items-center rounded-md border border-border bg-background px-3 text-sm font-medium text-destructive hover:bg-destructive/10 active:scale-[0.96]"
                      >
                        Hủy đơn
                      </button>
                      <button
                        type="button"
                        onClick={() => setScreen('shipping-dispatch')}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-sm font-medium text-primary-foreground hover:opacity-90 active:scale-[0.96]"
                      >
                        <TruckIcon size={15} />
                        <span>Tạo vận đơn & Giao hàng</span>
                      </button>
                    </>
                  )}

                  {activeOrder.status === 'shipping' && (
                    <>
                      <button
                        type="button"
                        onClick={() => setScreen('return-refund')}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-sm font-medium hover:bg-accent active:scale-[0.96]"
                      >
                        <RotateCcwIcon size={15} />
                        <span>Hoàn trả</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMarkCompleted(activeOrder.id)}
                        className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3.5 text-sm font-medium text-primary-foreground hover:opacity-90 active:scale-[0.96]"
                      >
                        <CheckCircleIcon size={15} />
                        <span>Xác nhận đã giao</span>
                      </button>
                    </>
                  )}

                  {activeOrder.status === 'completed' && (
                    <button
                      type="button"
                      onClick={() => setScreen('return-refund')}
                      className="inline-flex h-9 items-center gap-1.5 rounded-md border border-border bg-background px-3 text-sm font-medium hover:bg-accent active:scale-[0.96]"
                    >
                      <RotateCcwIcon size={15} />
                      <span>Yêu cầu hoàn trả</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Detail Grid */}
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                  {/* Items */}
                  <section className="rounded-lg border border-border bg-card p-5">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-semibold">Sản phẩm ({activeOrder.items.length})</h2>
                      <span className="text-xs text-muted-foreground">
                        Kênh: {activeOrder.channel}
                      </span>
                    </div>
                    <div className="mt-4 divide-y divide-border">
                      {activeOrder.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-4 py-3 text-sm"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="font-medium text-foreground">{item.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {item.variant} · {item.sku}
                            </div>
                          </div>
                          <div className="text-right tabular-nums">
                            <div className="font-medium">
                              {formatCurrency(item.price * item.quantity)}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {formatCurrency(item.price)} × {item.quantity}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                      <div className="flex justify-between text-muted-foreground">
                        <span>Tạm tính</span>
                        <span className="tabular-nums">
                          {formatCurrency(getOrderSubtotal(activeOrder))}
                        </span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>Phí vận chuyển</span>
                        <span className="tabular-nums">
                          {formatCurrency(activeOrder.shippingFee)}
                        </span>
                      </div>
                      {activeOrder.discount > 0 && (
                        <div className="flex justify-between text-muted-foreground">
                          <span>Giảm giá</span>
                          <span className="tabular-nums">
                            −{formatCurrency(activeOrder.discount)}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
                        <span>Tổng cộng</span>
                        <span className="tabular-nums">
                          {formatCurrency(getOrderTotal(activeOrder))}
                        </span>
                      </div>
                    </div>
                  </section>

                  {/* Timeline */}
                  <section className="rounded-lg border border-border bg-card p-5">
                    <h2 className="text-base font-semibold">Lịch sử xử lý</h2>
                    <ol className="mt-4 space-y-4">
                      {activeOrder.timeline.map((event, idx) => (
                        <li key={event.id} className="relative flex gap-3 pl-1">
                          <div className="flex flex-col items-center">
                            <span
                              className={`mt-1.5 size-2 rounded-full ${
                                idx === activeOrder.timeline.length - 1
                                  ? 'bg-primary'
                                  : 'bg-border'
                              }`}
                            />
                            {idx < activeOrder.timeline.length - 1 && (
                              <span className="mt-1 w-px flex-1 bg-border" />
                            )}
                          </div>
                          <div className="pb-1">
                            <div className="text-sm font-medium text-foreground">
                              {event.title}
                            </div>
                            <div className="text-xs text-muted-foreground tabular-nums">
                              {event.time} · {event.actor}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </section>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <section className="rounded-lg border border-border bg-card p-5 space-y-3 text-sm">
                    <h2 className="text-base font-semibold">Khách hàng</h2>
                    <div>
                      <div className="font-medium text-foreground">{activeOrder.customerName}</div>
                      <div className="text-muted-foreground tabular-nums">
                        {activeOrder.customerPhone}
                      </div>
                    </div>
                    <div className="border-t border-border pt-3">
                      <div className="text-xs font-medium text-muted-foreground">
                        Địa chỉ giao hàng
                      </div>
                      <div className="mt-1 text-pretty text-foreground">{activeOrder.address}</div>
                    </div>
                    {activeOrder.note && (
                      <div className="border-t border-border pt-3">
                        <div className="text-xs font-medium text-muted-foreground">Ghi chú</div>
                        <div className="mt-1 text-pretty text-foreground">{activeOrder.note}</div>
                      </div>
                    )}
                  </section>

                  <section className="rounded-lg border border-border bg-card p-5 space-y-3 text-sm">
                    <h2 className="text-base font-semibold">Thanh toán</h2>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phương thức</span>
                      <span className="font-medium">{activeOrder.paymentMethod}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Trạng thái</span>
                      <span className="font-medium">
                        {PAYMENT_STATUS_LABEL[activeOrder.paymentStatus]}
                      </span>
                    </div>
                  </section>

                  {activeOrder.shipping && (
                    <section className="rounded-lg border border-border bg-card p-5 space-y-2.5 text-sm">
                      <h2 className="text-base font-semibold">Vận chuyển</h2>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Đơn vị</span>
                        <span className="font-medium">{activeOrder.shipping.carrier}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Mã vận đơn</span>
                        <span className="font-mono text-xs font-medium">
                          {activeOrder.shipping.trackingCode}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Khối lượng</span>
                        <span className="tabular-nums">{activeOrder.shipping.weightGram} g</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Dự kiến giao</span>
                        <span>{activeOrder.shipping.estimatedDelivery}</span>
                      </div>
                    </section>
                  )}

                  {activeOrder.returnInfo && (
                    <section className="rounded-lg border border-rose-200 bg-rose-50/50 p-5 space-y-2 text-sm">
                      <h2 className="text-base font-semibold text-rose-900">Thông tin hoàn trả</h2>
                      <div className="flex justify-between">
                        <span className="text-rose-800/80">Lý do</span>
                        <span className="font-medium text-rose-950">
                          {activeOrder.returnInfo.reason}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-rose-800/80">Hình thức</span>
                        <span className="font-medium text-rose-950">
                          {activeOrder.returnInfo.method}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-rose-800/80">Số tiền hoàn</span>
                        <span className="font-semibold tabular-nums text-rose-950">
                          {formatCurrency(activeOrder.returnInfo.refundAmount)}
                        </span>
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 4: SHIPPING DISPATCH */}
          {screen === 'shipping-dispatch' && activeOrder && (
            <form onSubmit={handleDispatchSubmit} className="mx-auto max-w-2xl space-y-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setScreen('order-detail')}
                  className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-accent active:scale-[0.96]"
                  aria-label="Quay lại chi tiết đơn"
                >
                  <ArrowLeftIcon size={16} />
                </button>
                <h1 className="text-balance text-2xl font-semibold tracking-tight">
                  Tạo vận đơn · {activeOrder.id}
                </h1>
              </div>

              <section className="rounded-lg border border-border bg-card p-5 space-y-4">
                <h2 className="text-base font-semibold">Chọn đơn vị vận chuyển</h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {SHIPPING_CARRIERS.map((carrier) => {
                    const selected = carrier.id === selectedCarrierId;
                    return (
                      <button
                        key={carrier.id}
                        type="button"
                        onClick={() => setSelectedCarrierId(carrier.id)}
                        className={`flex flex-col items-start rounded-lg border p-3.5 text-left transition-colors ${
                          selected
                            ? 'border-primary bg-primary/5 ring-1 ring-primary'
                            : 'border-border hover:bg-muted/40'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span className="text-sm font-semibold">{carrier.name}</span>
                          <span className="text-sm font-medium tabular-nums">
                            {formatCurrency(carrier.fee)}
                          </span>
                        </div>
                        <span className="mt-1 text-xs text-muted-foreground">{carrier.eta}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid gap-4 pt-2 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Kho lấy hàng
                    </label>
                    <select
                      value={warehouse}
                      onChange={(e) => setWarehouse(e.target.value)}
                      className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                    >
                      <option value="Kho trung tâm TP.HCM">Kho trung tâm TP.HCM</option>
                      <option value="Kho Hà Nội">Kho Hà Nội</option>
                      <option value="Kho Đà Nẵng">Kho Đà Nẵng</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                      Khối lượng gói hàng (gram)
                    </label>
                    <input
                      type="number"
                      min={100}
                      step={50}
                      value={packageWeight}
                      onChange={(e) => setPackageWeight(e.target.value)}
                      className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm tabular-nums"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
                  <span className="text-muted-foreground">Tiền thu hộ (COD)</span>
                  <span className="font-semibold tabular-nums">
                    {activeOrder.paymentMethod === 'COD'
                      ? formatCurrency(getOrderTotal(activeOrder))
                      : '0 ₫'}
                  </span>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setScreen('order-detail')}
                    className="h-9 rounded-md border border-border bg-background px-4 text-sm font-medium hover:bg-accent active:scale-[0.96]"
                  >
                    Quay lại
                  </button>
                  <button
                    type="submit"
                    className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90 active:scale-[0.96]"
                  >
                    <TruckIcon size={15} />
                    <span>Bàn giao vận chuyển</span>
                  </button>
                </div>
              </section>
            </form>
          )}

          {/* SCREEN 5: RETURN & REFUND */}
          {screen === 'return-refund' && activeOrder && (
            <form onSubmit={handleReturnSubmit} className="mx-auto max-w-2xl space-y-6">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setScreen('order-detail')}
                  className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-background text-foreground hover:bg-accent active:scale-[0.96]"
                  aria-label="Quay lại chi tiết đơn"
                >
                  <ArrowLeftIcon size={16} />
                </button>
                <h1 className="text-balance text-2xl font-semibold tracking-tight">
                  Xử lý hoàn trả · {activeOrder.id}
                </h1>
              </div>

              <section className="rounded-lg border border-border bg-card p-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                    Lý do hoàn trả
                  </label>
                  <select
                    value={returnReason}
                    onChange={(e) => setReturnReason(e.target.value)}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                  >
                    <option value="Sản phẩm bị lỗi kỹ thuật">Sản phẩm bị lỗi kỹ thuật</option>
                    <option value="Giao sai mẫu hoặc sai kích cỡ">
                      Giao sai mẫu hoặc sai kích cỡ
                    </option>
                    <option value="Hư hại trong quá trình vận chuyển">
                      Hư hại trong quá trình vận chuyển
                    </option>
                    <option value="Khách hàng đổi ý">Khách hàng đổi ý</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                    Phương thức xử lý
                  </label>
                  <select
                    value={refundMethod}
                    onChange={(e) => setRefundMethod(e.target.value)}
                    className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
                  >
                    <option value="Hoàn về tài khoản ngân hàng">
                      Hoàn về tài khoản ngân hàng
                    </option>
                    <option value="Hoàn vào ví khách hàng">Hoàn vào ví khách hàng</option>
                    <option value="Đổi sản phẩm mới">Đổi sản phẩm mới</option>
                  </select>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4 text-sm">
                  <span className="text-muted-foreground">Tổng tiền hoàn dự kiến</span>
                  <span className="text-base font-semibold tabular-nums">
                    {formatCurrency(getOrderTotal(activeOrder))}
                  </span>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setScreen('order-detail')}
                    className="h-9 rounded-md border border-border bg-background px-4 text-sm font-medium hover:bg-accent active:scale-[0.96]"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90 active:scale-[0.96]"
                  >
                    <RotateCcwIcon size={15} />
                    <span>Xác nhận hoàn trả</span>
                  </button>
                </div>
              </section>
            </form>
          )}
        </div>
      </main>

      {/* Cancel Order AlertDialog */}
      {cancelDialogOrderId && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="cancel-dialog-title"
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4 overscroll-contain"
        >
          <div className="w-full max-w-md rounded-xl border border-border bg-card p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <h2 id="cancel-dialog-title" className="text-base font-semibold">
                Xác nhận hủy đơn {cancelDialogOrderId}
              </h2>
              <button
                type="button"
                aria-label="Đóng"
                onClick={() => setCancelDialogOrderId(null)}
                className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent"
              >
                <XIcon size={15} />
              </button>
            </div>
            <div className="mt-4">
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Lý do hủy đơn
              </label>
              <select
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="Khách hàng yêu cầu hủy">Khách hàng yêu cầu hủy</option>
                <option value="Hết hàng trong kho">Hết hàng trong kho</option>
                <option value="Không liên lạc được với khách">
                  Không liên lạc được với khách
                </option>
                <option value="Đơn trùng lặp">Đơn trùng lặp</option>
              </select>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setCancelDialogOrderId(null)}
                className="h-9 rounded-md border border-border bg-background px-3.5 text-sm font-medium hover:bg-accent active:scale-[0.96]"
              >
                Giữ lại đơn
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="h-9 rounded-md bg-destructive px-3.5 text-sm font-medium text-destructive-foreground hover:opacity-90 active:scale-[0.96]"
              >
                Xác nhận hủy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border border-border bg-foreground px-4 py-2.5 text-sm font-medium text-background shadow-lg"
        >
          <CheckCircleIcon size={15} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
