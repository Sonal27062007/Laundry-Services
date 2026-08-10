# Task 20 - Laundry Services Web App

**Student Name:** Sonal Talekar

## Problem

This project is a JavaScript laundry services web application. It allows a user to view services, add services to a cart, remove services, calculate the total, enter booking details and send a booking confirmation using EmailJS.

## Sections

- Responsive Navbar
- Hero Section
- Service Overview / Achievements
- Laundry Services
- Booking Services
- Email Confirmation
- Quality Description
- Newsletter Subscription
- Footer

## Files

```text
LaundryServices_Task20/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── laundry-machine.svg
    ├── wash.svg
    ├── dry-clean.svg
    ├── ironing.svg
    ├── express.svg
    └── quality.svg
```

## How to Run

1. Open the project folder in VS Code.
2. Keep `index.html`, `style.css`, `script.js` and the `images` folder together.
3. Open `index.html` in a browser.
4. Check the navbar and hero button.
5. Add different laundry services to the cart.
6. Remove an item and check the total.
7. Fill in the booking form.
8. Configure EmailJS before testing the real email confirmation.

## EmailJS Setup

The project contains the EmailJS code, but the keys must belong to the student.

In `script.js`, replace:

```javascript
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
```

with the values from your own EmailJS account.

The EmailJS template should accept these variables:

- `name`
- `email`
- `phone`
- `services`
- `total`

Then test one booking and confirm that the email is received.

## Learning / Debugging Notes

Do not copy this section unchanged. After testing the project, write your own short notes.

### What I understood

- How HTML sections are connected using IDs.
- How CSS Grid and media queries make the page responsive.
- How JavaScript stores selected services in an array.
- How DOM elements are updated after Add/Remove.
- How EmailJS sends the booking details.

### Problems I faced

Write the actual errors you see while testing here.

Example format:

```text
Problem:
What I changed:
Result:
```

### Final Testing Checklist

- [ ] Navbar links work.
- [ ] Mobile menu opens and closes.
- [ ] Hero button scrolls to booking.
- [ ] Add Items works.
- [ ] Remove Now works.
- [ ] Total amount changes correctly.
- [ ] Booking validation works.
- [ ] EmailJS sends a real test email.
- [ ] Thank-you message appears after successful email.
- [ ] Newsletter form displays its message.
- [ ] All local images load.
- [ ] Page works on mobile width.
