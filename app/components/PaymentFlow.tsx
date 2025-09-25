'use client';

import { useState, useCallback } from 'react';
import { useWalletClient, useConnect, useDisconnect, useAccount } from 'wagmi';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { CreditCard, CheckCircle, XCircle, Loader2, AlertCircle } from 'lucide-react';
import { useX402Payment } from '@/lib/payments';
import { PaymentRequest, PaymentResponse } from '@/lib/types';
import { SAMPLE_COURSES } from '@/lib/constants';

interface PaymentFlowProps {
  courseId: string;
  onPaymentSuccess?: (response: PaymentResponse) => void;
  onPaymentError?: (error: string) => void;
}

export function PaymentFlow({ courseId, onPaymentSuccess, onPaymentError }: PaymentFlowProps) {
  const { data: walletClient } = useWalletClient();
  const { address, isConnected } = useAccount();
  const paymentHandler = useX402Payment(walletClient || null);

  const [paymentState, setPaymentState] = useState<{
    status: 'idle' | 'processing' | 'confirming' | 'success' | 'error';
    message?: string;
    transactionHash?: string;
  }>({ status: 'idle' });

  // Find course information
  const course = SAMPLE_COURSES.find(c => c.courseId === courseId);
  const coursePrice = course?.price || 0;
  const courseName = course?.title || 'Unknown Course';

  const handlePayment = useCallback(async () => {
    if (!paymentHandler || !address || !course) {
      setPaymentState({ 
        status: 'error', 
        message: 'Please connect your wallet first' 
      });
      return;
    }

    try {
      setPaymentState({ status: 'processing', message: 'Preparing payment...' });

      const paymentRequest: PaymentRequest = {
        courseId,
        amount: coursePrice,
        recipient: '0x742e4c7d4d54b7b3e4c9b5b2b1b1b1b1b1b1b1b1', // Demo recipient address
        metadata: {
          courseName,
          studentAddress: address,
        },
      };

      // Initialize payment
      setPaymentState({ status: 'processing', message: 'Sending transaction...' });
      const paymentResponse = await paymentHandler.initializePayment(paymentRequest);

      setPaymentState({
        status: 'confirming',
        message: 'Waiting for transaction confirmation...',
        transactionHash: paymentResponse.transactionHash,
      });

      // Wait for confirmation
      const confirmedResponse = await paymentHandler.confirmTransaction(paymentResponse.transactionHash);

      if (confirmedResponse.status === 'confirmed') {
        setPaymentState({
          status: 'success',
          message: 'Payment successful! Course access granted.',
          transactionHash: confirmedResponse.transactionHash,
        });
        onPaymentSuccess?.(confirmedResponse);
      } else {
        throw new Error('Transaction failed');
      }
    } catch (error: any) {
      const errorMessage = error.message || 'Payment failed';
      setPaymentState({
        status: 'error',
        message: errorMessage,
      });
      onPaymentError?.(errorMessage);
    }
  }, [paymentHandler, address, course, courseId, coursePrice, courseName, onPaymentSuccess, onPaymentError]);

  const resetPayment = useCallback(() => {
    setPaymentState({ status: 'idle' });
  }, []);

  const renderPaymentStatus = () => {
    switch (paymentState.status) {
      case 'processing':
        return (
          <div className="flex items-center gap-3 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
            <div>
              <div className="font-medium text-blue-400">Processing Payment</div>
              <div className="text-sm text-muted">{paymentState.message}</div>
            </div>
          </div>
        );

      case 'confirming':
        return (
          <div className="flex items-center gap-3 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
            <Loader2 className="w-5 h-5 text-yellow-400 animate-spin" />
            <div className="flex-1">
              <div className="font-medium text-yellow-400">Confirming Transaction</div>
              <div className="text-sm text-muted">{paymentState.message}</div>
              {paymentState.transactionHash && (
                <div className="text-xs text-muted mt-1">
                  Tx: {paymentState.transactionHash.slice(0, 10)}...{paymentState.transactionHash.slice(-8)}
                </div>
              )}
            </div>
          </div>
        );

      case 'success':
        return (
          <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <CheckCircle className="w-5 h-5 text-green-400" />
            <div className="flex-1">
              <div className="font-medium text-green-400">Payment Successful!</div>
              <div className="text-sm text-muted">{paymentState.message}</div>
              {paymentState.transactionHash && (
                <a
                  href={`https://basescan.org/tx/${paymentState.transactionHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-accent hover:underline mt-1 block"
                >
                  View on BaseScan
                </a>
              )}
            </div>
          </div>
        );

      case 'error':
        return (
          <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
            <XCircle className="w-5 h-5 text-red-400" />
            <div className="flex-1">
              <div className="font-medium text-red-400">Payment Failed</div>
              <div className="text-sm text-muted">{paymentState.message}</div>
            </div>
            <button
              onClick={resetPayment}
              className="text-sm text-accent hover:underline"
            >
              Try Again
            </button>
          </div>
        );

      default:
        return null;
    }
  };

  if (!course) {
    return (
      <div className="text-center p-4">
        <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
        <div className="text-red-400">Course not found</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Course Information */}
      <div className="glass-card p-6">
        <h3 className="text-xl font-semibold mb-2">{courseName}</h3>
        <p className="text-muted mb-4">{course.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-accent">{coursePrice} USDC</div>
          <div className="text-sm text-muted">
            {course.estimatedHours} hours • {course.difficulty}
          </div>
        </div>
      </div>

      {/* Payment Status */}
      {paymentState.status !== 'idle' && renderPaymentStatus()}

      {/* Payment Actions */}
      <div className="glass-card p-6">
        {!isConnected ? (
          <div className="text-center">
            <div className="mb-4">
              <CreditCard className="w-12 h-12 text-muted mx-auto mb-2" />
              <h4 className="text-lg font-semibold">Connect Wallet to Purchase</h4>
              <p className="text-muted">Connect your wallet to purchase this course with USDC</p>
            </div>
            <ConnectWallet>
              <button className="btn-primary">Connect Wallet</button>
            </ConnectWallet>
          </div>
        ) : paymentState.status === 'success' ? (
          <div className="text-center">
            <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-2" />
            <h4 className="text-lg font-semibold text-green-400">Course Purchased!</h4>
            <p className="text-muted">You now have access to this course</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-center">
              <h4 className="text-lg font-semibold mb-2">Complete Purchase</h4>
              <p className="text-muted">
                Pay {coursePrice} USDC to get instant access to {courseName}
              </p>
            </div>

            <div className="bg-surface p-4 rounded-lg">
              <div className="flex justify-between items-center text-sm mb-2">
                <span>Course Price:</span>
                <span>{coursePrice} USDC</span>
              </div>
              <div className="flex justify-between items-center text-sm mb-2">
                <span>Network:</span>
                <span>Base</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium">
                <span>Total:</span>
                <span className="text-accent">{coursePrice} USDC</span>
              </div>
            </div>

            <button
              onClick={handlePayment}
              disabled={paymentState.status === 'processing' || paymentState.status === 'confirming'}
              className="w-full btn-primary flex items-center gap-2 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {paymentState.status === 'processing' || paymentState.status === 'confirming' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <CreditCard className="w-4 h-4" />
              )}
              {paymentState.status === 'processing' || paymentState.status === 'confirming'
                ? 'Processing...'
                : `Pay ${coursePrice} USDC`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}