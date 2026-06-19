"use client";

import { updateOrderStatus } from "@/app/actions/order";
import { statusLabel } from "@/lib/utils";

const STATUSES = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
] as const;

export function OrderStatusForm({
  id,
  current,
}: {
  id: string;
  current: string;
}) {
  return (
    <form action={updateOrderStatus} className="flex items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <select
        name="status"
        defaultValue={current}
        className="input py-1.5 text-sm"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {statusLabel(s)}
          </option>
        ))}
      </select>
      <button type="submit" className="btn-secondary py-1.5">
        Mettre à jour
      </button>
    </form>
  );
}
