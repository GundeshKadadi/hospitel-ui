# Payment Collection Modal

## Source
- [app/receptionist-portal/billing/page.tsx](../../app/receptionist-portal/billing/page.tsx)

## Purpose
Handles a payment collection workflow for a selected invoice including balance calculation and payment method selection.

## Trigger
- User clicks the payment action for an invoice from the billing table.

## Behavior
- Dark backdrop and centered white payment dialog.
- Header shows invoice/patient context and includes a close button.
- Summary card lists:
  - Invoice total
  - Already paid amount
  - Balance due
- Form fields include:
  - Payment amount (₹)
  - Payment method: Cash, UPI, Card, Bank Transfer
- Actions:
  - Cancel closes without recording payment
  - Record Payment submits the payment entry in demo mode

## Design notes
- The balance due is calculated inline and shown clearly before the user submits.
- The modal is styled to match the receptionist and billing UI, with a clean transaction summary layout.

## Demo status
This modal is a demo-only front-end workflow and does not process real payments or persist invoice data.
