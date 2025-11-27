# Razorpay Integration Setup Guide

## Overview
Razorpay payment gateway has been integrated into your Event & E-commerce platform. This guide will help you configure it.

## Prerequisites
- A Razorpay account (Sign up at https://razorpay.com/)
- Access to Razorpay Dashboard

## Step 1: Get Razorpay API Keys

1. **Login to Razorpay Dashboard**
   - Go to https://dashboard.razorpay.com/
   - Login with your credentials

2. **Navigate to API Keys**
   - Go to Settings → API Keys
   - Or directly visit: https://dashboard.razorpay.com/app/keys

3. **Generate Keys**
   - Click on "Generate Test Keys" for testing mode
   - Click on "Generate Live Keys" for production mode
   - You'll get:
     - `Key ID` (starts with rzp_test_ or rzp_live_)
     - `Key Secret` (keep this confidential)

## Step 2: Configure Environment Variables

1. **Create .env file in server directory**
   ```bash
   cd server
   cp .env.example .env
   ```

2. **Add Razorpay credentials to .env**
   ```env
   RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxxx
   RAZORPAY_KEY_SECRET=your_secret_key_here
   ```

3. **Other required environment variables**
   ```env
   MONGO_URI=mongodb://localhost:27017/event-ecommerce
   JWT_SECRET=your_jwt_secret_key
   JWT_EXPIRE=30d
   PORT=5000
   ```

## Step 3: Test the Integration

### Using Test Mode:
- Use test keys (rzp_test_...)
- Use test card numbers provided by Razorpay:
  - **Success**: 4111 1111 1111 1111
  - **Failure**: 4000 0000 0000 0002
- Any CVV (3 digits)
- Any future expiry date

### Test UPI:
- UPI ID: success@razorpay
- This will simulate successful payment

## Step 4: Enable Payment Methods

1. **Login to Razorpay Dashboard**
2. **Go to Settings → Configuration**
3. **Enable payment methods you want to accept:**
   - Credit/Debit Cards
   - Net Banking
   - UPI
   - Wallets (Paytm, PhonePe, etc.)
   - EMI options

## Step 5: Webhook Configuration (Optional but Recommended)

1. **Create webhook endpoint**
   - Endpoint: `https://yourdomain.com/api/webhook/razorpay`
   
2. **Configure in Dashboard**
   - Go to Settings → Webhooks
   - Add webhook URL
   - Select events to listen (payment.captured, payment.failed, etc.)
   - Set webhook secret

## Step 6: Go Live

### When ready for production:

1. **Complete KYC verification**
   - Submit business documents
   - Bank account verification
   - Wait for approval

2. **Switch to Live Keys**
   - Generate Live Keys from dashboard
   - Update .env with live keys:
     ```env
     RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxxx
     RAZORPAY_KEY_SECRET=your_live_secret_key
     ```

3. **Test thoroughly**
   - Make small test transactions
   - Verify refund process
   - Check settlement reports

## Features Implemented

✅ **Secure Payment Processing**
- Payment signature verification
- Automatic order creation after successful payment
- Stock/ticket inventory management

✅ **Multiple Payment Options**
- All major Credit/Debit cards
- Net Banking (100+ banks)
- UPI (Google Pay, PhonePe, Paytm, etc.)
- Wallets
- EMI options

✅ **User Experience**
- Beautiful checkout UI
- Real-time payment status
- Order confirmation
- Payment failure handling

✅ **Security**
- Server-side signature verification
- Encrypted transactions
- PCI DSS compliant

## Transaction Flow

1. User selects items and proceeds to checkout
2. User selects Razorpay as payment method
3. Razorpay order is created on server
4. Razorpay checkout modal opens
5. User completes payment
6. Payment signature is verified on server
7. Order is created in database
8. Inventory is updated
9. User is redirected to orders page

## Troubleshooting

### Issue: Razorpay checkout not opening
- Check if Razorpay script is loaded (check browser console)
- Verify API keys are correct
- Check network tab for API errors

### Issue: Payment verification fails
- Ensure RAZORPAY_KEY_SECRET is correctly set
- Check if signature verification logic is correct
- Verify webhook secret if using webhooks

### Issue: Order not created after payment
- Check server logs for errors
- Verify database connection
- Check if stock/tickets are available

## Support Resources

- **Razorpay Documentation**: https://razorpay.com/docs/
- **API Reference**: https://razorpay.com/docs/api/
- **Support**: https://razorpay.com/support/
- **Status Page**: https://status.razorpay.com/

## Security Best Practices

1. ⚠️ **Never expose Key Secret in frontend code**
2. ✅ Always verify payment signature on server
3. ✅ Use HTTPS in production
4. ✅ Implement rate limiting
5. ✅ Log all transactions
6. ✅ Set up monitoring and alerts
7. ✅ Regular security audits

## Payment Methods Available via Razorpay

- **Cards**: Visa, Mastercard, RuPay, American Express, Diners
- **UPI**: All UPI apps (Google Pay, PhonePe, Paytm, BHIM, etc.)
- **Net Banking**: 50+ banks
- **Wallets**: Paytm, PhonePe, Mobikwik, Freecharge, Ola Money
- **EMI**: Credit/Debit Card EMI, Cardless EMI
- **PayLater**: LazyPay, Simpl, ePayLater

## Costs and Fees

- **Domestic Cards**: 2% + GST
- **International Cards**: 3% + GST  
- **UPI**: Free (₹0)
- **Net Banking**: ₹7-10 per transaction
- **Wallets**: 2% + GST

*Refer to Razorpay pricing page for latest rates*

---

**Ready to accept payments!** 🎉

For any issues, check the Razorpay dashboard or contact support.
