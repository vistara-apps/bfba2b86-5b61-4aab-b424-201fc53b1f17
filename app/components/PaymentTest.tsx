'use client';

import { useState } from 'react';
import { useWalletClient, useAccount } from 'wagmi';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { useX402Payment } from '@/lib/payments';
import { PAYMENT_CONFIG } from '@/lib/constants';

export function PaymentTest() {
  const { data: walletClient } = useWalletClient();
  const { address, isConnected } = useAccount();
  const paymentHandler = useX402Payment(walletClient || null);

  const [testResults, setTestResults] = useState<{
    balanceCheck: 'pending' | 'success' | 'error';
    paymentInit: 'pending' | 'success' | 'error';
    txConfirmation: 'pending' | 'success' | 'error';
    errorHandling: 'pending' | 'success' | 'error';
  }>({
    balanceCheck: 'pending',
    paymentInit: 'pending',
    txConfirmation: 'pending',
    errorHandling: 'pending',
  });

  const [testOutput, setTestOutput] = useState<string[]>([]);

  const addOutput = (message: string, type: 'info' | 'success' | 'error' = 'info') => {
    setTestOutput(prev => [...prev, `[${type.toUpperCase()}] ${message}`]);
  };

  const runBalanceTest = async () => {
    if (!paymentHandler || !address) {
      addOutput('Wallet not connected', 'error');
      return;
    }

    try {
      addOutput('Testing USDC balance check...');
      
      // Test with a small amount
      const testRequest = {
        courseId: '1',
        amount: 0.01, // 0.01 USDC
        recipient: '0x742e4c7d4d54b7b3e4c9b5b2b1b1b1b1b1b1b1b1',
      };

      // This will check balance internally
      await paymentHandler.initializePayment(testRequest);
      
      setTestResults(prev => ({ ...prev, balanceCheck: 'success' }));
      addOutput('✓ Balance check passed', 'success');
    } catch (error: any) {
      setTestResults(prev => ({ ...prev, balanceCheck: 'error' }));
      addOutput(`✗ Balance check failed: ${error.message}`, 'error');
    }
  };

  const runPaymentTest = async () => {
    if (!paymentHandler || !address) {
      addOutput('Wallet not connected', 'error');
      return;
    }

    try {
      addOutput('Testing payment initialization...');
      
      const testRequest = {
        courseId: '1',
        amount: 10, // 10 USDC for DeFi course
        recipient: '0x742e4c7d4d54b7b3e4c9b5b2b1b1b1b1b1b1b1b1',
        metadata: {
          courseName: 'DeFi Fundamentals',
          studentAddress: address,
        },
      };

      const response = await paymentHandler.initializePayment(testRequest);
      
      setTestResults(prev => ({ ...prev, paymentInit: 'success' }));
      addOutput(`✓ Payment initialized: ${response.transactionHash}`, 'success');
      
      // Test confirmation
      addOutput('Testing transaction confirmation...');
      const confirmed = await paymentHandler.confirmTransaction(response.transactionHash);
      
      setTestResults(prev => ({ ...prev, txConfirmation: 'success' }));
      addOutput(`✓ Transaction confirmed: ${confirmed.status}`, 'success');
      
    } catch (error: any) {
      setTestResults(prev => ({ 
        ...prev, 
        paymentInit: 'error',
        txConfirmation: 'error' 
      }));
      addOutput(`✗ Payment test failed: ${error.message}`, 'error');
    }
  };

  const runErrorHandlingTest = async () => {
    if (!paymentHandler) {
      addOutput('Wallet not connected', 'error');
      return;
    }

    try {
      addOutput('Testing error handling...');
      
      // Test with invalid recipient
      const invalidRequest = {
        courseId: '1',
        amount: 10,
        recipient: 'invalid-address',
      };

      await paymentHandler.initializePayment(invalidRequest);
      
      setTestResults(prev => ({ ...prev, errorHandling: 'error' }));
      addOutput('✗ Error handling failed - should have thrown error', 'error');
      
    } catch (error: any) {
      setTestResults(prev => ({ ...prev, errorHandling: 'success' }));
      addOutput(`✓ Error handling works: ${error.message}`, 'success');
    }
  };

  const runAllTests = async () => {
    setTestOutput([]);
    setTestResults({
      balanceCheck: 'pending',
      paymentInit: 'pending',
      txConfirmation: 'pending',
      errorHandling: 'pending',
    });

    addOutput('Starting x402 payment flow tests...');
    addOutput(`USDC Contract: ${PAYMENT_CONFIG.USDC_CONTRACT_ADDRESS}`);
    addOutput(`Connected Address: ${address}`);
    
    await runBalanceTest();
    await runErrorHandlingTest();
    // Note: Actual payment test is commented out to avoid real transactions
    // await runPaymentTest();
    
    addOutput('Test suite completed!');
  };

  const getStatusIcon = (status: 'pending' | 'success' | 'error') => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-400" />;
    }
  };

  return (
    <div className="glass-card p-6 space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">X402 Payment Flow Tests</h2>
        <p className="text-muted">Test the payment integration with USDC on Base network</p>
      </div>

      {!isConnected ? (
        <div className="text-center">
          <p className="mb-4">Connect your wallet to run tests</p>
          <ConnectWallet>
            <button className="btn-primary">Connect Wallet</button>
          </ConnectWallet>
        </div>
      ) : (
        <>
          {/* Test Status */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-surface p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                {getStatusIcon(testResults.balanceCheck)}
                <span className="text-sm font-medium">Balance Check</span>
              </div>
              <div className="text-xs text-muted">USDC balance verification</div>
            </div>
            
            <div className="bg-surface p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                {getStatusIcon(testResults.paymentInit)}
                <span className="text-sm font-medium">Payment Init</span>
              </div>
              <div className="text-xs text-muted">Transaction initialization</div>
            </div>
            
            <div className="bg-surface p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                {getStatusIcon(testResults.txConfirmation)}
                <span className="text-sm font-medium">Confirmation</span>
              </div>
              <div className="text-xs text-muted">Transaction confirmation</div>
            </div>
            
            <div className="bg-surface p-3 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                {getStatusIcon(testResults.errorHandling)}
                <span className="text-sm font-medium">Error Handling</span>
              </div>
              <div className="text-xs text-muted">Error scenarios</div>
            </div>
          </div>

          {/* Test Controls */}
          <div className="flex gap-4">
            <button
              onClick={runAllTests}
              className="btn-primary"
            >
              Run All Tests
            </button>
            <button
              onClick={() => setTestOutput([])}
              className="btn-secondary"
            >
              Clear Output
            </button>
          </div>

          {/* Test Output */}
          <div className="bg-surface p-4 rounded-lg">
            <h3 className="font-medium mb-2">Test Output</h3>
            <div className="font-mono text-sm space-y-1 max-h-60 overflow-y-auto">
              {testOutput.length === 0 ? (
                <div className="text-muted">No output yet</div>
              ) : (
                testOutput.map((line, index) => (
                  <div
                    key={index}
                    className={`${
                      line.includes('[ERROR]') ? 'text-red-400' :
                      line.includes('[SUCCESS]') ? 'text-green-400' :
                      'text-muted'
                    }`}
                  >
                    {line}
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}