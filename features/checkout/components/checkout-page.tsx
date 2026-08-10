"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/stores/cart";
import { useCart } from "@/hooks/use-data";
import { useFormatMoney } from "@/hooks/use-format";
import { cn } from "@/utils/cn";
import { Lock, ShieldCheck, Truck, Check, CreditCard } from "@/components/icons/icons";

type Step = "shipping" | "payment" | "review";

const steps: { id: Step; label: string }[] = [
  { id: "shipping", label: "Shipping" },
  { id: "payment", label: "Payment" },
  { id: "review", label: "Review" },
];

export function CheckoutPage() {
  const items = useCartStore((s) => s.items);
  const clear = useCartStore((s) => s.clear);
  const { data } = useCart();
  const format = useFormatMoney();
  const [step, setStep] = useState<Step>("shipping");
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [zip, setZip] = useState("");
  const [shipping, setShipping] = useState<"standard" | "express">("standard");
  const [payment, setPayment] = useState<"card" | "paypal" | "applepay">("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  const shippingCost = useMemo(() => {
    if (!data) return 0;
    if (shipping === "express") return 24;
    return data.shipping.amount;
  }, [data, shipping]);

  const total = useMemo(() => {
    if (!data) return 0;
    return data.subTotal.amount + shippingCost + data.tax.amount;
  }, [data, shippingCost]);

  if (!items.length && !placed) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-lg font-medium text-ink">Your bag is empty</p>
        <p className="text-sm text-ink-muted">Add something beautiful before checking out.</p>
        <Button href="/category/new-in">Shop New Arrivals</Button>
      </div>
    );
  }

  const shippingComplete = email && firstName && lastName && address && city && zip;

  const placeOrder = () => {
    setPlacing(true);
    setTimeout(() => {
      setPlacing(false);
      setPlaced(true);
      clear();
      toast.success("Order placed — thank you!");
    }, 1200);
  };

  if (placed) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.4, duration: 0.6 }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success"
        >
          <Check size={28} strokeWidth={2.5} />
        </motion.span>
        <h1 className="mb-0 font-display !text-3xl !font-semibold text-ink">Order confirmed</h1>
        <p className="max-w-sm text-sm leading-6 text-ink-muted">
          A confirmation has been sent to <span className="font-medium text-ink">{email}</span>.
          Your pieces are being prepared with care.
        </p>
        <div className="mt-2 flex gap-3">
          <Button href="/account/orders" variant="outline">
            View orders
          </Button>
          <Button href="/">Continue shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="mb-8 font-display !text-3xl !font-semibold text-ink">Checkout</h1>

      <ol className="mb-8 flex items-center gap-2" aria-label="Checkout progress">
        {steps.map((s, index) => {
          const currentIndex = steps.findIndex((x) => x.id === step);
          const done = index < currentIndex;
          const active = index === currentIndex;
          return (
            <li key={s.id} className="flex items-center gap-2">
              {index > 0 && <span className="h-px w-8 bg-border" aria-hidden="true" />}
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 text-xs font-medium",
                  active ? "text-accent" : done ? "text-success" : "text-ink-muted"
                )}
                aria-current={active ? "step" : undefined}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full border text-[11px]",
                    active
                      ? "border-accent bg-accent text-accent-fg"
                      : done
                        ? "border-success bg-success text-white"
                        : "border-border text-ink-muted"
                  )}
                >
                  {done ? <Check size={11} strokeWidth={3} /> : index + 1}
                </span>
                {s.label}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
            >
              {step === "shipping" && (
                <section className="rounded-lg border border-border bg-background p-6">
                  <h2 className="mb-0 font-display !text-xl !font-semibold text-ink">
                    Contact & shipping
                  </h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
                    </div>
                    <Field label="First name" value={firstName} onChange={setFirstName} placeholder="Adrian" />
                    <Field label="Last name" value={lastName} onChange={setLastName} placeholder="Moreau" />
                    <div className="sm:col-span-2">
                      <Field label="Street address" value={address} onChange={setAddress} placeholder="18 Lombard Street" />
                    </div>
                    <Field label="City" value={city} onChange={setCity} placeholder="San Francisco" />
                    <Field label="ZIP / Postcode" value={zip} onChange={setZip} placeholder="94111" />
                  </div>

                  <div className="mt-6">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                      Delivery method
                    </p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        { id: "standard" as const, label: "Standard", eta: "3–5 business days", price: data?.shipping.amount ?? 0 },
                        { id: "express" as const, label: "Express", eta: "1–2 business days", price: 24 },
                      ].map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setShipping(option.id)}
                          aria-pressed={shipping === option.id}
                          className={cn(
                            "flex items-center justify-between gap-3 rounded-md border p-4 text-left transition-all duration-300",
                            shipping === option.id
                              ? "border-accent bg-accent-soft/40 ring-1 ring-accent/40"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <div>
                            <p className="text-sm font-semibold text-ink">{option.label}</p>
                            <p className="text-xs text-ink-muted">{option.eta}</p>
                          </div>
                          <span className="text-sm font-medium text-ink">
                            {option.price === 0 ? "Free" : format(option.price)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    size="lg"
                    fullWidth
                    className="mt-6"
                    disabled={!shippingComplete}
                    onClick={() => setStep("payment")}
                  >
                    Continue to payment
                  </Button>
                </section>
              )}

              {step === "payment" && (
                <section className="rounded-lg border border-border bg-background p-6">
                  <h2 className="mb-0 font-display !text-xl !font-semibold text-ink">Payment</h2>
                  <div className="mt-5 grid gap-3">
                    {[
                      { id: "card" as const, label: "Credit / Debit Card", hint: "Visa, Mastercard, Amex" },
                      { id: "paypal" as const, label: "PayPal", hint: "Pay with your PayPal balance" },
                      { id: "applepay" as const, label: "Apple Pay", hint: "Fastest checkout" },
                    ].map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setPayment(option.id)}
                        aria-pressed={payment === option.id}
                        className={cn(
                          "flex items-center justify-between gap-3 rounded-md border p-4 text-left transition-all duration-300",
                          payment === option.id
                            ? "border-accent bg-accent-soft/40 ring-1 ring-accent/40"
                            : "border-border hover:border-accent/50"
                        )}
                      >
                        <div>
                          <p className="text-sm font-semibold text-ink">{option.label}</p>
                          <p className="text-xs text-ink-muted">{option.hint}</p>
                        </div>
                        <span className="flex h-5 w-5 items-center justify-center rounded-full border border-border">
                          {payment === option.id && <Check size={11} strokeWidth={3} className="text-accent" />}
                        </span>
                      </button>
                    ))}
                  </div>

                  {payment === "card" && (
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <Field
                          label="Card number"
                          value={cardNumber}
                          onChange={setCardNumber}
                          placeholder="4242 4242 4242 4242"
                          inputMode="numeric"
                          maxLength={19}
                        />
                      </div>
                      <Field
                        label="Expiry"
                        value={cardExpiry}
                        onChange={setCardExpiry}
                        placeholder="MM / YY"
                        inputMode="numeric"
                        maxLength={7}
                      />
                      <Field
                        label="CVC"
                        value={cardCvc}
                        onChange={setCardCvc}
                        placeholder="123"
                        inputMode="numeric"
                        maxLength={4}
                      />
                    </div>
                  )}

                  <div className="mt-6 flex items-center gap-2 rounded-md bg-muted/60 px-4 py-3 text-xs text-ink-muted">
                    <Lock size={13} className="shrink-0 text-success" />
                    Payments are encrypted and never stored on our servers.
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button variant="outline" onClick={() => setStep("shipping")}>
                      Back
                    </Button>
                    <Button size="lg" fullWidth onClick={() => setStep("review")}>
                      Review order
                    </Button>
                  </div>
                </section>
              )}

              {step === "review" && (
                <section className="rounded-lg border border-border bg-background p-6">
                  <h2 className="mb-0 font-display !text-xl !font-semibold text-ink">Review order</h2>
                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-muted">Deliver to</dt>
                      <dd className="text-right font-medium text-ink">
                        {firstName} {lastName}
                        <br />
                        {address}
                        <br />
                        {city} {zip}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-muted">Delivery</dt>
                      <dd className="font-medium text-ink capitalize">
                        {shipping} · {shippingCost === 0 ? "Free" : format(shippingCost)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-muted">Payment</dt>
                      <dd className="font-medium capitalize text-ink">{payment.replace("applepay", "Apple Pay")}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink-muted">Email</dt>
                      <dd className="font-medium text-ink">{email}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex gap-3">
                    <Button variant="outline" onClick={() => setStep("payment")}>
                      Back
                    </Button>
                    <Button size="lg" fullWidth onClick={placeOrder} disabled={placing}>
                      {placing ? "Placing order…" : `Place order · ${format(total)}`}
                    </Button>
                  </div>
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <aside className="h-fit rounded-lg border border-border bg-background p-5 lg:sticky lg:top-6">
          <h2 className="mb-0 font-display !text-lg !font-semibold text-ink">Order summary</h2>
          <ul className="mt-4 space-y-3">
            {data?.lines.map((line) => (
              <li key={`${line.product.id}-${line.size}-${line.color}`} className="flex gap-3">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md bg-muted">
                  <Image
                    src={line.product.images[0].src}
                    alt={line.product.images[0].alt}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-semibold text-background">
                    {line.quantity}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-ink">{line.product.name}</p>
                  <p className="text-xs text-ink-muted">
                    {line.size} · {line.color}
                  </p>
                </div>
                <span className="text-sm font-medium text-ink">{format(line.lineTotal.amount)}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-muted">Subtotal</dt>
              <dd className="font-medium text-ink">{data ? format(data.subTotal.amount) : "—"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-muted">Shipping</dt>
              <dd className="font-medium text-ink">
                {shippingCost === 0 ? "Free" : format(shippingCost)}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-muted">Tax</dt>
              <dd className="font-medium text-ink">{data ? format(data.tax.amount) : "—"}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3">
              <dt className="font-semibold text-ink">Total</dt>
              <dd className="font-display !text-lg !font-semibold text-ink">
                {data ? format(total) : "—"}
              </dd>
            </div>
          </dl>

          <div className="mt-5 space-y-2 text-xs text-ink-muted">
            <p className="flex items-center gap-2">
              <Truck size={14} className="text-accent" /> Free returns within 30 days
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-accent" /> Buyer protection included
            </p>
            <p className="flex items-center gap-2">
              <CreditCard size={14} className="text-accent" /> Pay in 4 interest-free instalments
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  inputMode,
  maxLength,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
  inputMode?: "text" | "numeric" | "email";
  maxLength?: number;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-ink-subtle">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        inputMode={inputMode}
        maxLength={maxLength}
        placeholder={placeholder}
        className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30"
      />
    </label>
  );
}
