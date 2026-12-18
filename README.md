# Creators.app UI Assignment

This project contains a UI-only booking flow for reviewing the Creators.app bookings screens. The screens are public so they can be checked without signing in.

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open the pages in your browser:

   - Bookings landing page: <http://localhost:3000/bookings>
   - Availability setup: <http://localhost:3000/bookings/availability>

If port `3000` is already in use, Next.js will choose another port. Use the URL printed in the terminal.

## Demo credentials

The booking assignment pages do not require signing in. To try the mock login flow:

- Email: `aanya@example.com`
- Phone: `+919876543210`
- Password: any non-empty value
- Verification code (OTP): `123456`

These are frontend-only mock credentials; there is no real account or password.

## Check the assignment

1. Open `/bookings` to review the bookings introduction and setup cards.
2. Select **Set up bookings** or **Set hours & prices** to open the availability screen.
3. On the availability screen, select **Add unavailable days** to open the modal.
4. In the modal, browse months, select a date or range, optionally edit the note, then select **Add unavailable days**. The added range appears in the unavailable-days list.
5. Use **Cancel**, the close button, or `Escape` to dismiss the modal without adding the range.

The booking screens are a visual prototype: availability settings, prices, and save actions are not connected to a backend and do not persist after reload.
