'use client'

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatMoney(val) {
  return `₹${Number(val || 0).toLocaleString('en-IN')}`
}

export function buildInvoiceHtml(order) {
  const orderNumber = order.orderNumber || order.id || 'OB-ORDER'
  const invoiceNumber = `INV-${orderNumber.replace(/^OB-?/i, '')}`
  const orderDate = order.date
    ? order.date
    : order.createdAt
      ? new Date(order.createdAt).toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })
      : new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })

  const items = Array.isArray(order.items) ? order.items : []
  const shippingFee = Number(order.shippingFee || 0)
  const grandTotal = Number(order.total ?? order.amount ?? 0)
  const itemsSubtotal = items.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
    0
  )
  const discountAmount = Math.max(0, itemsSubtotal + shippingFee - grandTotal)

  const addr = order.address || {}
  const customerName = addr.name || order.customerName || 'Valued Customer'

  const rowsHtml =
    items.length > 0
      ? items
          .map(
            (item, idx) => `
      <tr>
        <td style="padding:12px 10px;border-bottom:1px solid #efe0d0;">${idx + 1}</td>
        <td style="padding:12px 10px;border-bottom:1px solid #efe0d0;">
          <div style="font-weight:600;color:#3f1417;">${escapeHtml(item.name)}</div>
          ${item.size ? `<div style="font-size:11px;color:#7a5456;">Variant: ${escapeHtml(item.size)}</div>` : ''}
        </td>
        <td style="padding:12px 10px;border-bottom:1px solid #efe0d0;text-align:center;">${Number(item.qty || 1)}</td>
        <td style="padding:12px 10px;border-bottom:1px solid #efe0d0;text-align:right;">${formatMoney(item.price)}</td>
        <td style="padding:12px 10px;border-bottom:1px solid #efe0d0;text-align:right;font-weight:600;color:#4c0c12;">${formatMoney(Number(item.price || 0) * Number(item.qty || 1))}</td>
      </tr>`
          )
          .join('')
      : `<tr><td colspan="5" style="padding:14px;text-align:center;color:#7a5456;">Order Summary (${escapeHtml(order.itemsCount || 1)} items)</td></tr>`

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Invoice ${escapeHtml(invoiceNumber)} - Outline Belle</title>
  <style>
    @media print {
      body { background: #fff !important; padding: 0 !important; }
      .no-print { display: none !important; }
      .sheet { box-shadow: none !important; border: none !important; }
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      background: #fdf6ef;
      color: #3f1417;
      margin: 0;
      padding: 28px 16px;
    }
    .sheet {
      max-width: 820px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e7cbb0;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 14px 36px rgba(94, 7, 16, 0.08);
    }
    .header {
      background: linear-gradient(135deg, #680912 0%, #44040a 100%);
      color: #ffffff;
      padding: 28px 32px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }
    .brand { font-family: Georgia, serif; font-size: 28px; font-weight: 700; letter-spacing: 0.5px; color: #f6d58e; margin: 0; }
    .tagline { font-size: 12px; color: #fbe8d6; margin-top: 4px; }
    .inv-meta { text-align: right; font-size: 12.5px; line-height: 1.6; }
    .content { padding: 28px 32px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 24px; }
    .box { background: #fdf8f3; border: 1px solid #efe0d0; border-radius: 12px; padding: 14px 16px; font-size: 13px; line-height: 1.6; }
    .box-title { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: #680912; margin-bottom: 6px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    th { background: #fbe8d6; color: #4c0c12; text-align: left; padding: 10px; font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.5px; }
    .totals { margin-top: 20px; margin-left: auto; width: 300px; font-size: 13.5px; }
    .tot-row { display: flex; justify-content: space-between; padding: 6px 0; color: #5c3c3e; }
    .tot-final { border-top: 2px solid #680912; margin-top: 8px; padding-top: 10px; font-size: 16px; font-weight: 700; color: #4c0c12; }
    .footer { border-top: 1px solid #efe0d0; padding: 18px 32px; background: #fdfaf6; font-size: 11.5px; color: #7a5456; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
    .print-bar { max-width: 820px; margin: 0 auto 14px; display: flex; justify-content: flex-end; gap: 10px; }
    .btn { background: #680912; color: #fff; border: none; border-radius: 999px; padding: 9px 20px; font-size: 13px; font-weight: 600; cursor: pointer; }
  </style>
</head>
<body>
  <div class="print-bar no-print">
    <button class="btn" onclick="window.print()">Print / Save as PDF</button>
  </div>
  <div class="sheet">
    <div class="header">
      <div>
        <h1 class="brand">Outline Belle</h1>
        <div class="tagline">Luxury Skincare &amp; Clean Beauty Essentials</div>
      </div>
      <div class="inv-meta">
        <div style="font-size:15px;font-weight:700;color:#f6d58e;">TAX INVOICE</div>
        <div>Invoice #: <strong>${escapeHtml(invoiceNumber)}</strong></div>
        <div>Order #: <strong>${escapeHtml(orderNumber)}</strong></div>
        <div>Date: <strong>${escapeHtml(orderDate)}</strong></div>
      </div>
    </div>

    <div class="content">
      <div class="grid">
        <div class="box">
          <div class="box-title">Billed &amp; Shipped To</div>
          <div style="font-weight:700;color:#3f1417;">${escapeHtml(customerName)}</div>
          ${addr.line ? `<div>${escapeHtml(addr.line)}</div>` : ''}
          ${addr.city ? `<div>${escapeHtml(addr.city)}</div>` : ''}
          ${addr.phone ? `<div>Phone: ${escapeHtml(addr.phone)}</div>` : ''}
        </div>
        <div class="box">
          <div class="box-title">Order &amp; Dispatch Details</div>
          <div>Status: <strong>${escapeHtml(order.status || 'Confirmed')}</strong></div>
          <div>Payment Method: <strong>${escapeHtml(order.paymentMethod || 'Online')}</strong></div>
          <div>Courier Partner: <strong>${escapeHtml(order.courier || 'Standard Express')}</strong></div>
          ${order.trackingId ? `<div>Tracking ID: <strong>${escapeHtml(order.trackingId)}</strong></div>` : ''}
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:40px;">#</th>
            <th>Product Description</th>
            <th style="text-align:center;width:70px;">Qty</th>
            <th style="text-align:right;width:110px;">Unit Price</th>
            <th style="text-align:right;width:120px;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <div class="totals">
        <div class="tot-row">
          <span>Items Subtotal</span>
          <span>${formatMoney(itemsSubtotal || grandTotal)}</span>
        </div>
        ${
          discountAmount > 0
            ? `<div class="tot-row" style="color:#15803d;"><span>Promo / Discount</span><span>-${formatMoney(discountAmount)}</span></div>`
            : ''
        }
        <div class="tot-row">
          <span>Shipping Charge</span>
          <span>${shippingFee === 0 ? 'FREE' : formatMoney(shippingFee)}</span>
        </div>
        <div class="tot-row tot-final">
          <span>Grand Total</span>
          <span>${formatMoney(grandTotal)}</span>
        </div>
      </div>
    </div>

    <div class="footer">
      <span>Outline Belle • 123 Beauty Street, Lucknow, UP - 226001 • hello@outlinebelle.com</span>
      <span>This is a computer-generated invoice.</span>
    </div>
  </div>
</body>
</html>`
}

export function downloadOrderInvoice(order) {
  if (!order) return false
  const html = buildInvoiceHtml(order)
  const popup = typeof window !== 'undefined' ? window.open('', '_blank', 'width=900,height=720') : null

  if (popup) {
    popup.document.open()
    popup.document.write(html)
    popup.document.close()
    popup.focus()
    setTimeout(() => {
      try {
        popup.print()
      } catch {
        // user can click Print / Save as PDF button
      }
    }, 350)
    return true
  }

  // Fallback: download HTML invoice file directly if popup blocked
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `OutlineBelle-Invoice-${order.orderNumber || order.id || 'Order'}.html`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
  return true
}
