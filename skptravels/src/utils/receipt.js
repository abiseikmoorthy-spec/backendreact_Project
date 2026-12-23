import { formatINR } from './formatters';

export function downloadBookingReceipt(trip) {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>SKP Travels Receipt — ${trip.bookingId}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #0b1f3a; padding: 36px; max-width: 720px; margin: auto; }
    .header { border-bottom: 2px solid #d4af37; padding-bottom: 16px; display: flex; justify-content: space-between; align-items: center; }
    .brand { font-size: 24px; font-weight: bold; color: #0b1f3a; }
    .tag { font-size: 12px; color: #b89222; letter-spacing: 1px; text-transform: uppercase; }
    .box { background: #fcfbf8; border: 1px solid #d9e2ec; border-radius: 10px; padding: 18px; margin-top: 20px; }
    .row { display: flex; justify-content: space-between; padding: 6px 0; border-bottom: 1px solid #f0f4f8; font-size: 14px; }
    .row:last-child { border-bottom: none; }
    .total { font-size: 18px; font-weight: bold; color: #0b1f3a; margin-top: 10px; }
    .footer { margin-top: 28px; font-size: 12px; color: #627d98; }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">SKP TRAVELS</div>
      <div class="tag">Your Journey, Our Responsibility.</div>
    </div>
    <div><strong>Receipt:</strong> ${trip.bookingId}</div>
  </div>
  <div class="box">
    <div class="row"><span>Service Type</span><strong>${trip.serviceType}</strong></div>
    <div class="row"><span>Package / Vehicle</span><strong>${trip.itemTitle}</strong></div>
    <div class="row"><span>Route</span><strong>${trip.pickup} to ${trip.destination}</strong></div>
    <div class="row"><span>Travel Date &amp; Time</span><strong>${trip.travelDate} • ${trip.pickupTime}</strong></div>
    <div class="row"><span>Passengers</span><strong>${trip.passengers}</strong></div>
    <div class="row"><span>Driver / Vehicle</span><strong>${trip.driver?.name || 'TBA'} (${trip.driver?.vehicleNumber || 'TBA'})</strong></div>
    <div class="row"><span>Booking Status</span><strong>${trip.status.toUpperCase()}</strong></div>
    <div class="row"><span>Payment Status</span><strong>${trip.paymentStatus}</strong></div>
    <div class="row total"><span>Total Amount</span><span>${formatINR(trip.totalAmount)}</span></div>
  </div>
  <div class="footer">
    SKP House, 42 Anna Salai, Nungambakkam, Chennai — 600006 • 24x7 Concierge: +91 1800 102 7570
  </div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `SKP-Receipt-${trip.bookingId}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
