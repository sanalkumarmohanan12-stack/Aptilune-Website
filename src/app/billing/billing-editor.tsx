"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./billing.module.css";

type Item = { id: number; description: string; quantity: string; rate: string };

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const today = () => {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
};

export function BillingEditor() {
  const [invoiceNumber, setInvoiceNumber] = useState("SAMPLE-001");
  const [date, setDate] = useState("");
  const [customer, setCustomer] = useState("Sample Customer");
  const [customerAddress, setCustomerAddress] = useState("Customer address");
  const [items, setItems] = useState<Item[]>([
    { id: 1, description: "Sample training session", quantity: "1", rate: "2500" },
  ]);
  const [nextId, setNextId] = useState(2);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setDate(today()));
    return () => cancelAnimationFrame(frame);
  }, []);

  const updateItem = (id: number, field: keyof Omit<Item, "id">, value: string) => {
    setItems((current) => current.map((item) => item.id === id ? { ...item, [field]: value } : item));
  };
  const total = items.reduce((sum, item) => sum + (Number(item.quantity) || 0) * (Number(item.rate) || 0), 0);

  return (
    <main className={styles.page}>
      <div className={styles.toolbar}>
        <Link href="/" className={styles.homeLink}>← Aptilune</Link>
        <button className={styles.printButton} type="button" onClick={() => window.print()}>
          Print bill
        </button>
      </div>

      <div className={styles.intro}>
        <span className={styles.badge}>Sample billing</span>
        <h1>Create a sample bill</h1>
        <p>Edit the details, then tap <strong>Print bill</strong> to use your phone’s print menu. Select a printer or save it as a PDF.</p>
      </div>

      <section className={styles.editor} aria-labelledby="details-heading">
        <h2 id="details-heading">Bill details</h2>
        <div className={styles.fields}>
          <label>Invoice number<input value={invoiceNumber} onChange={(event) => setInvoiceNumber(event.target.value)} /></label>
          <label>Date<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
          <label>Customer name<input value={customer} onChange={(event) => setCustomer(event.target.value)} /></label>
          <label>Customer address<input value={customerAddress} onChange={(event) => setCustomerAddress(event.target.value)} /></label>
        </div>

        <div className={styles.itemsHeading}>
          <h3>Items</h3>
          <button type="button" className={styles.addButton} onClick={() => {
            setItems((current) => [...current, { id: nextId, description: "", quantity: "1", rate: "0" }]);
            setNextId((id) => id + 1);
          }}>+ Add item</button>
        </div>
        <div className={styles.itemEditors}>
          {items.map((item, index) => (
            <div className={styles.itemEditor} key={item.id}>
              <label className={styles.description}>Item {index + 1}<input value={item.description} onChange={(event) => updateItem(item.id, "description", event.target.value)} placeholder="Description" /></label>
              <label>Qty<input type="number" min="0" step="1" inputMode="numeric" value={item.quantity} onChange={(event) => updateItem(item.id, "quantity", event.target.value)} /></label>
              <label>Rate (₹)<input type="number" min="0" step="0.01" inputMode="decimal" value={item.rate} onChange={(event) => updateItem(item.id, "rate", event.target.value)} /></label>
              <button type="button" className={styles.removeButton} aria-label={`Remove item ${index + 1}`} onClick={() => setItems((current) => current.filter((entry) => entry.id !== item.id))}>Remove</button>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.invoice} aria-label="Bill preview">
        <div className={styles.invoiceTop}>
          <div>
            <div className={styles.brand}>Aptilune</div>
            <div className={styles.documentType}>Sample invoice</div>
          </div>
          <div className={styles.invoiceMeta}>
            <div><span>Invoice no.</span><strong>{invoiceNumber || "—"}</strong></div>
            <div><span>Date</span><strong>{date || "—"}</strong></div>
          </div>
        </div>
        <div className={styles.billTo}>
          <span>Bill to</span>
          <strong>{customer || "—"}</strong>
          <p>{customerAddress || "—"}</p>
        </div>
        <div className={styles.tableWrap}>
          <table>
            <thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.description || "—"}</td>
                  <td>{item.quantity || "0"}</td>
                  <td>{money.format(Number(item.rate) || 0)}</td>
                  <td>{money.format((Number(item.quantity) || 0) * (Number(item.rate) || 0))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.total}><span>Total</span><strong>{money.format(total)}</strong></div>
        <p className={styles.sampleNote}>Sample only · This is not a payment request or tax invoice.</p>
      </section>
    </main>
  );
}
