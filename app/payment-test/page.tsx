'use client';

import { AppShell } from '../components/AppShell';
import { PaymentTest } from '../components/PaymentTest';
import { PaymentFlow } from '../components/PaymentFlow';
import { useState } from 'react';
import { PaymentResponse } from '@/lib/types';

export default function PaymentTestPage() {
  const [paymentSuccess, setPaymentSuccess] = useState<PaymentResponse | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const handlePaymentSuccess = (response: PaymentResponse) => {
    setPaymentSuccess(response);
    setPaymentError(null);
  };

  const handlePaymentError = (error: string) => {
    setPaymentError(error);
    setPaymentSuccess(null);
  };

  return (
    <AppShell currentPage="Payment Test">
      <div className="space-y-8">
        {/* Header */}
        <div className="glass-card p-6">
          <h1 className="text-3xl font-bold mb-2">
            X402 Payment Flow <span className="text-gradient">Testing</span>
          </h1>
          <p className="text-muted text-lg">
            Test and verify the USDC payment integration on Base network
          </p>
        </div>

        {/* Payment Results */}
        {paymentSuccess && (
          <div className="glass-card p-6 border-green-500/20">
            <h2 className="text-xl font-semibold text-green-400 mb-4">Payment Successful! 🎉</h2>
            <div className="bg-surface p-4 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted">Transaction Hash:</span>
                  <div className="font-mono text-accent break-all">{paymentSuccess.transactionHash}</div>
                </div>
                <div>
                  <span className="text-muted">Amount:</span>
                  <div className="font-semibold">{paymentSuccess.amount} USDC</div>
                </div>
                <div>
                  <span className="text-muted">Status:</span>
                  <div className="font-semibold text-green-400">{paymentSuccess.status}</div>
                </div>
                <div>
                  <span className="text-muted">Course ID:</span>
                  <div className="font-semibold">{paymentSuccess.courseId}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {paymentError && (
          <div className="glass-card p-6 border-red-500/20">
            <h2 className="text-xl font-semibold text-red-400 mb-4">Payment Failed ❌</h2>
            <div className="bg-surface p-4 rounded-lg">
              <div className="text-red-400 font-medium">{paymentError}</div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Automated Tests */}
          <PaymentTest />

          {/* Manual Payment Test */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-semibold mb-4">Manual Payment Test</h2>
            <p className="text-muted mb-6">
              Test the complete payment flow for the DeFi Fundamentals course
            </p>
            
            <PaymentFlow
              courseId="1"
              onPaymentSuccess={handlePaymentSuccess}
              onPaymentError={handlePaymentError}
            />
          </div>
        </div>

        {/* Implementation Details */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-semibold mb-4">Implementation Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2 text-accent">✅ Completed Tasks</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Integrated wagmi useWalletClient hook</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Implemented x402-axios integration</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Added USDC on Base support</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Created payment flow components</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Implemented error handling</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Added transaction confirmation</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-2 text-accent">🛠 Technical Details</h3>
              <ul className="space-y-2 text-sm">
                <li><strong>Network:</strong> Base (Chain ID: 8453)</li>
                <li><strong>Token:</strong> Native USDC</li>
                <li><strong>Contract:</strong> 0x833589...1f17</li>
                <li><strong>Payment Protocol:</strong> x402</li>
                <li><strong>Wallet Integration:</strong> Wagmi v2</li>
                <li><strong>UI Framework:</strong> OnchainKit</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}