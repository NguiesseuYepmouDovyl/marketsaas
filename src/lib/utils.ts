export function formatXaf(amount: number): string {
  return new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  }).format(amount) + " FCFA";
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function orderReference(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `CMD-${ts}-${rnd}`;
}

const PAYMENT_LABELS: Record<string, string> = {
  MOMO_MTN: "MTN Mobile Money",
  MOMO_ORANGE: "Orange Money",
  CASH_ON_DELIVERY: "Paiement à la livraison",
};

export function paymentLabel(method: string): string {
  return PAYMENT_LABELS[method] ?? method;
}

const STATUS_LABELS: Record<string, string> = {
  PENDING: "En attente",
  CONFIRMED: "Confirmée",
  SHIPPED: "Expédiée",
  DELIVERED: "Livrée",
  CANCELLED: "Annulée",
};

export function statusLabel(status: string): string {
  return STATUS_LABELS[status] ?? status;
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
