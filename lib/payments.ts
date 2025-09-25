'use client';

import { WalletClient, createPublicClient, http } from 'viem';
import { base } from 'viem/chains';
import { parseUnits, formatUnits } from 'viem';
import axios from 'axios';
import { PaymentRequest, PaymentResponse, X402PaymentFlow } from './types';
import { PAYMENT_CONFIG } from './constants';

// Create x402-axios instance
const x402Axios = axios.create({
  baseURL: PAYMENT_CONFIG.PAYMENT_GATEWAY_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Add request interceptor for x402 authentication
x402Axios.interceptors.request.use((config) => {
  // Add x402 specific headers
  config.headers['X-Payment-Protocol'] = 'x402';
  config.headers['X-Chain-Id'] = base.id.toString();
  return config;
});

// Add response interceptor for error handling
x402Axios.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('X402 Payment Error:', error.response?.data || error.message);
    throw error;
  }
);

// USDC ABI for transfer function
const USDC_ABI = [
  {
    name: 'transfer',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
  {
    name: 'balanceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'owner', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'allowance',
    type: 'function',
    stateMutability: 'view',
    inputs: [
      { name: 'owner', type: 'address' },
      { name: 'spender', type: 'address' },
    ],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'approve',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'spender', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
] as const;

// Create public client for reading blockchain data
const publicClient = createPublicClient({
  chain: base,
  transport: http(),
});

export class X402PaymentHandler implements X402PaymentFlow {
  constructor(private walletClient: WalletClient) {}

  async initializePayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      // Validate request
      this.validatePaymentRequest(request);

      // Get wallet address
      const [account] = await this.walletClient.getAddresses();
      if (!account) {
        throw new Error('No wallet connected');
      }

      // Check USDC balance
      await this.checkUSDCBalance(account, request.amount);

      // Prepare transaction data
      const amountInWei = parseUnits(request.amount.toString(), 6); // USDC has 6 decimals

      // Send transaction through wallet
      const hash = await this.walletClient.writeContract({
        address: PAYMENT_CONFIG.USDC_CONTRACT_ADDRESS,
        abi: USDC_ABI,
        functionName: 'transfer',
        args: [request.recipient as `0x${string}`, amountInWei],
        account,
        chain: base,
      });

      // Create payment response
      const paymentResponse: PaymentResponse = {
        transactionHash: hash,
        status: 'pending',
        amount: request.amount,
        courseId: request.courseId,
        timestamp: new Date().toISOString(),
      };

      // Notify x402 gateway about the payment
      try {
        await x402Axios.post('/payment/notify', {
          transactionHash: hash,
          amount: request.amount,
          courseId: request.courseId,
          studentAddress: account,
          recipientAddress: request.recipient,
          chainId: base.id,
          timestamp: paymentResponse.timestamp,
        });
      } catch (notifyError) {
        console.warn('Failed to notify x402 gateway:', notifyError);
        // Continue with payment even if notification fails
      }

      return paymentResponse;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  async confirmTransaction(transactionHash: string): Promise<PaymentResponse> {
    try {
      // Get transaction receipt using public client
      const receipt = await publicClient.getTransactionReceipt({
        hash: transactionHash as `0x${string}`,
      });

      // Update payment status based on receipt
      const status = receipt.status === 'success' ? 'confirmed' : 'failed';

      // Extract payment details from receipt (this would need more sophisticated parsing in a real app)
      const paymentResponse: PaymentResponse = {
        transactionHash,
        status,
        amount: 0, // This would need to be parsed from logs
        courseId: '', // This would need to be retrieved from the original request
        timestamp: new Date().toISOString(),
        blockNumber: Number(receipt.blockNumber),
        gasUsed: receipt.gasUsed.toString(),
      };

      // Notify x402 gateway about confirmation
      try {
        await x402Axios.post('/payment/confirm', {
          transactionHash,
          status,
          blockNumber: receipt.blockNumber,
          gasUsed: receipt.gasUsed.toString(),
        });
      } catch (confirmError) {
        console.warn('Failed to confirm with x402 gateway:', confirmError);
      }

      return paymentResponse;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  handleError(error: any): void {
    console.error('X402 Payment Error:', error);
    
    if (error.message?.includes('insufficient funds')) {
      throw new Error('Insufficient USDC balance for this transaction');
    } else if (error.message?.includes('user rejected')) {
      throw new Error('Transaction was rejected by user');
    } else if (error.message?.includes('network')) {
      throw new Error('Network error. Please check your connection and try again');
    } else {
      throw new Error('Payment failed. Please try again or contact support');
    }
  }

  private validatePaymentRequest(request: PaymentRequest): void {
    if (!request.courseId) {
      throw new Error('Course ID is required');
    }
    if (!request.amount || request.amount <= 0) {
      throw new Error('Valid amount is required');
    }
    if (!request.recipient || !request.recipient.startsWith('0x')) {
      throw new Error('Valid recipient address is required');
    }
  }

  private async checkUSDCBalance(account: string, requiredAmount: number): Promise<void> {
    try {
      const balance = await publicClient.readContract({
        address: PAYMENT_CONFIG.USDC_CONTRACT_ADDRESS,
        abi: USDC_ABI,
        functionName: 'balanceOf',
        args: [account as `0x${string}`],
      });

      const balanceInUSDC = parseFloat(formatUnits(balance as bigint, 6));
      
      if (balanceInUSDC < requiredAmount) {
        throw new Error(`Insufficient USDC balance. Required: ${requiredAmount}, Available: ${balanceInUSDC.toFixed(2)}`);
      }
    } catch (error) {
      console.error('Failed to check USDC balance:', error);
      throw new Error('Failed to verify USDC balance');
    }
  }
}

// Utility function to create payment handler
export function createPaymentHandler(walletClient: WalletClient): X402PaymentHandler {
  return new X402PaymentHandler(walletClient);
}

// Hook for easy integration with React components
export function useX402Payment(walletClient: WalletClient | null) {
  if (!walletClient) {
    return null;
  }
  
  return createPaymentHandler(walletClient);
}