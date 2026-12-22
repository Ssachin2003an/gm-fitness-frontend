import React, { useState } from 'react';
import './PaymentHistoryDemo.css';
import PaymentHistoryModal from './PaymentHistoryModal';
import { History } from 'lucide-react';

const PaymentHistoryDemo: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  const sampleData = [
    {
      paymentId: 1,
      invoiceNumber: "INV-2025-09-70100",
      paymentDate: "2025-09-02T13:07:00.88639",
      amountPaid: 14600.00,
      remainingAmount: 0.00,
      totalAmount: 18000.00,
      paymentMethod: "Card" as const,
      notes: null,
      branchName: "Main Branch",
      planType: "Standard"
    },
    {
      paymentId: "2",
      invoiceNumber: "INV-2025-09-70100",
      paymentDate: "2025-09-01T23:26:54.044808",
      amountPaid: 200.00,
      remainingAmount: 14600.00,
      totalAmount: 18000.00,
      paymentMethod: "UPI" as const,
      notes: null,
      branchName: "Main Branch",
      planType: "Standard"
    },
    {
      paymentId: "3",
      invoiceNumber: "INV-2025-09-70100",
      paymentDate: "2025-09-01T23:26:37.258863",
      amountPaid: 500.00,
      remainingAmount: 14800.00,
      totalAmount: 18000.00,
      paymentMethod: "UPI" as const,
      notes: null,
      branchName: "Main Branch",
      planType: "Standard"
    },
    {
      paymentId: "4",
      invoiceNumber: "INV-2025-09-70100",
      paymentDate: "2025-09-01T23:15:44.638856",
      amountPaid: 200.00,
      remainingAmount: 15300.00,
      totalAmount: 18000.00,
      paymentMethod: "Cash" as const,
      notes: null,
      branchName: "Main Branch",
      planType: "Standard"
    }
  ];

  return (
    <div className="gm-payment-history-demo p-8 bg-black min-h-screen">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-white mb-6">Payment History Modal Demo</h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 px-6 py-3 bg-[#C5C9D0] hover:bg-[#AEB4BE] text-black rounded-lg font-medium transition-colors duration-200"
        >
          <History className="h-5 w-5" />
          <span>Show Payment History</span>
        </button>
      </div>

      <PaymentHistoryModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        memberName="John Doe"
        invoiceNumber="INV-2025-09-70100"
        totalAmount={18000.00}
        paymentHistories={sampleData}
        isLoading={false}
        error={null}
      />
    </div>
  );
};

export default PaymentHistoryDemo;
