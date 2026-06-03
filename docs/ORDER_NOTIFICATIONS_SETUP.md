# Order Notifications Setup

The checkout now prepares order notifications for the shop owner and the customer.

## What Works Without Paid APIs

- The customer order is saved.
- The shop owner WhatsApp chat opens with the full order details.
- The success page gives the customer WhatsApp and email copy buttons.

This uses normal WhatsApp click-to-chat links. It is the best no-cost option, but WhatsApp still asks a person to tap Send.

## True Automatic Email Or WhatsApp

The website is Firebase-only and deployed as static Firebase Hosting. Static hosting cannot secretly send SMTP email or automatic WhatsApp messages because that needs a trusted backend.

If you later want fully automatic messages, use one of these Firebase backend options:

- Firebase Cloud Functions
- Firebase App Hosting
- a trusted external webhook service

For lifetime-free hosting, keep using the current WhatsApp click-to-chat and email-copy flow.
