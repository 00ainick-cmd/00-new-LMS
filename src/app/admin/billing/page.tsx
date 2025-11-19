'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { RetroHeader } from '@/components/RetroHeader'
import { LoadingPixels } from '@/components/RetroAnimations'
import { useRetroSound } from '@/hooks/useSound'

interface Customer {
  id: string
  email: string
  name: string
  plan: string
  status: string
  amount: number
  lastPayment: string | null
}

interface AdminBillingData {
  customers: Customer[]
  stats: {
    totalRevenue: number
    activeSubscriptions: number
    pastDueCount: number
    canceledThisMonth: number
  }
  recentFailedPayments: {
    id: string
    email: string
    amount: number
    date: string
  }[]
}

export default function AdminBillingPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const { playSound } = useRetroSound()

  const [data, setData] = useState<AdminBillingData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState<'customers' | 'failed' | 'coupons'>('customers')
  const [showCouponModal, setShowCouponModal] = useState(false)
  const [showRefundModal, setShowRefundModal] = useState(false)
  const [showInvoiceModal, setShowInvoiceModal] = useState(false)
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  // Coupon form state
  const [couponCode, setCouponCode] = useState('')
  const [couponPercent, setCouponPercent] = useState('')
  const [couponDuration, setCouponDuration] = useState('once')

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
      return
    }

    if (status === 'authenticated') {
      if (session?.user?.role !== 'ADMIN') {
        router.push('/')
        return
      }
      fetchAdminData()
    }
  }, [status, session, router])

  const fetchAdminData = async () => {
    try {
      const response = await fetch('/api/admin/billing')
      const result = await response.json()

      if (result.error) {
        setError(result.error)
      } else {
        setData(result)
      }
    } catch (err) {
      setError('Failed to load admin data')
    } finally {
      setLoading(false)
    }
  }

  const handleRetryPayment = async (customerId: string) => {
    try {
      playSound('click')
      const response = await fetch('/api/admin/retry-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerId }),
      })

      const result = await response.json()

      if (result.error) {
        setError(result.error)
        playSound('error')
      } else {
        playSound('success')
        fetchAdminData()
      }
    } catch (err) {
      setError('Failed to retry payment')
      playSound('error')
    }
  }

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      playSound('click')
      const response = await fetch('/api/admin/create-coupon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: couponCode.toUpperCase(),
          percentOff: parseInt(couponPercent),
          duration: couponDuration,
        }),
      })

      const result = await response.json()

      if (result.error) {
        setError(result.error)
        playSound('error')
      } else {
        playSound('success')
        setShowCouponModal(false)
        setCouponCode('')
        setCouponPercent('')
      }
    } catch (err) {
      setError('Failed to create coupon')
      playSound('error')
    }
  }

  const handleRefund = async (amount: number, reason: string) => {
    if (!selectedCustomer) return

    try {
      playSound('click')
      const response = await fetch('/api/admin/refund', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerId: selectedCustomer.id,
          amount: amount * 100, // Convert to cents
          reason,
        }),
      })

      const result = await response.json()

      if (result.error) {
        setError(result.error)
        playSound('error')
      } else {
        playSound('success')
        setShowRefundModal(false)
        fetchAdminData()
      }
    } catch (err) {
      setError('Failed to process refund')
      playSound('error')
    }
  }

  const handleCreateInvoice = async (amount: number, description: string) => {
    if (!selectedCustomer) return

    try {
      playSound('click')
      const response = await fetch('/api/admin/create-invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerId: selectedCustomer.id,
          amount: amount * 100,
          description,
        }),
      })

      const result = await response.json()

      if (result.error) {
        setError(result.error)
        playSound('error')
      } else {
        playSound('success')
        setShowInvoiceModal(false)
      }
    } catch (err) {
      setError('Failed to create invoice')
      playSound('error')
    }
  }

  if (loading || status === 'loading') {
    return (
      <main className="min-h-screen">
        <RetroHeader />
        <div className="flex items-center justify-center h-[60vh]">
          <LoadingPixels />
        </div>
      </main>
    )
  }

  const filteredCustomers = data?.customers.filter(
    (c) =>
      c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <main className="min-h-screen">
      <RetroHeader />

      <div className="relative">
        <div className="scanline"></div>

        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-pixel text-3xl text-center mb-8">
              <span className="text-retro-yellow">ADMIN</span>
              <span className="text-retro-cyan"> CONTROL CENTER</span>
            </h1>

            {error && (
              <div className="mb-6 p-4 bg-retro-pink/20 border border-retro-pink rounded">
                <p className="font-mono text-sm text-retro-pink">{error}</p>
              </div>
            )}

            {/* Stats */}
            {data?.stats && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="retro-card text-center">
                  <p className="font-pixel text-2xl text-retro-green">
                    ${(data.stats.totalRevenue / 100).toFixed(0)}
                  </p>
                  <p className="font-mono text-xs text-gray-400">TOTAL REVENUE</p>
                </div>
                <div className="retro-card text-center">
                  <p className="font-pixel text-2xl text-retro-cyan">
                    {data.stats.activeSubscriptions}
                  </p>
                  <p className="font-mono text-xs text-gray-400">ACTIVE SUBS</p>
                </div>
                <div className="retro-card text-center">
                  <p className="font-pixel text-2xl text-retro-orange">
                    {data.stats.pastDueCount}
                  </p>
                  <p className="font-mono text-xs text-gray-400">PAST DUE</p>
                </div>
                <div className="retro-card text-center">
                  <p className="font-pixel text-2xl text-retro-pink">
                    {data.stats.canceledThisMonth}
                  </p>
                  <p className="font-mono text-xs text-gray-400">CANCELED</p>
                </div>
              </div>
            )}

            {/* Tabs */}
            <div className="flex gap-4 mb-6">
              {(['customers', 'failed', 'coupons'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 font-pixel text-xs ${
                    activeTab === tab
                      ? 'bg-retro-cyan text-retro-black'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Customers Tab */}
            {activeTab === 'customers' && (
              <div className="retro-card">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-pixel text-lg text-retro-yellow">
                    CUSTOMER LIST
                  </h2>
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search..."
                    className="retro-input w-48 text-sm py-2"
                  />
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-retro-cyan/30">
                        <th className="text-left font-mono text-xs text-gray-400 py-2">
                          EMAIL
                        </th>
                        <th className="text-left font-mono text-xs text-gray-400 py-2">
                          PLAN
                        </th>
                        <th className="text-left font-mono text-xs text-gray-400 py-2">
                          STATUS
                        </th>
                        <th className="text-left font-mono text-xs text-gray-400 py-2">
                          MRR
                        </th>
                        <th className="text-right font-mono text-xs text-gray-400 py-2">
                          ACTIONS
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCustomers?.map((customer) => (
                        <tr
                          key={customer.id}
                          className="border-b border-retro-cyan/10 hover:bg-retro-cyan/5"
                        >
                          <td className="py-3 font-mono text-sm text-white">
                            {customer.email}
                          </td>
                          <td className="py-3 font-mono text-sm text-gray-300">
                            {customer.plan}
                          </td>
                          <td className="py-3">
                            <span
                              className={`font-mono text-xs ${
                                customer.status === 'ACTIVE'
                                  ? 'text-retro-green'
                                  : customer.status === 'PAST_DUE'
                                  ? 'text-retro-orange'
                                  : 'text-retro-pink'
                              }`}
                            >
                              {customer.status}
                            </span>
                          </td>
                          <td className="py-3 font-mono text-sm text-white">
                            ${(customer.amount / 100).toFixed(0)}
                          </td>
                          <td className="py-3 text-right">
                            <button
                              onClick={() => {
                                setSelectedCustomer(customer)
                                setShowRefundModal(true)
                              }}
                              className="text-xs font-mono text-retro-cyan hover:underline mr-3"
                            >
                              REFUND
                            </button>
                            <button
                              onClick={() => {
                                setSelectedCustomer(customer)
                                setShowInvoiceModal(true)
                              }}
                              className="text-xs font-mono text-retro-yellow hover:underline"
                            >
                              INVOICE
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Failed Payments Tab */}
            {activeTab === 'failed' && (
              <div className="retro-card">
                <h2 className="font-pixel text-lg text-retro-yellow mb-4">
                  FAILED PAYMENTS
                </h2>

                {data?.recentFailedPayments &&
                data.recentFailedPayments.length > 0 ? (
                  <div className="space-y-3">
                    {data.recentFailedPayments.map((payment) => (
                      <div
                        key={payment.id}
                        className="flex justify-between items-center py-3 border-b border-retro-cyan/20"
                      >
                        <div>
                          <p className="font-mono text-white">{payment.email}</p>
                          <p className="font-mono text-sm text-gray-400">
                            ${(payment.amount / 100).toFixed(2)} -{' '}
                            {new Date(payment.date).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRetryPayment(payment.id)}
                          className="retro-button-secondary text-xs"
                        >
                          RETRY
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-mono text-gray-400 text-center py-8">
                    No failed payments 🎮
                  </p>
                )}
              </div>
            )}

            {/* Coupons Tab */}
            {activeTab === 'coupons' && (
              <div className="retro-card">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="font-pixel text-lg text-retro-yellow">
                    COUPON CODES
                  </h2>
                  <button
                    onClick={() => setShowCouponModal(true)}
                    className="retro-button text-xs"
                  >
                    + CREATE
                  </button>
                </div>

                <p className="font-mono text-gray-400 text-center py-8">
                  Create coupons to offer discounts to players
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Coupon Modal */}
      {showCouponModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="retro-card max-w-md mx-4">
            <h3 className="font-pixel text-xl text-retro-yellow mb-4">
              CREATE COUPON
            </h3>
            <form onSubmit={handleCreateCoupon} className="space-y-4">
              <div>
                <label className="block font-mono text-sm text-gray-400 mb-2">
                  CODE
                </label>
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  required
                  className="retro-input"
                  placeholder="SUMMER2024"
                />
              </div>
              <div>
                <label className="block font-mono text-sm text-gray-400 mb-2">
                  PERCENT OFF
                </label>
                <input
                  type="number"
                  value={couponPercent}
                  onChange={(e) => setCouponPercent(e.target.value)}
                  required
                  min="1"
                  max="100"
                  className="retro-input"
                  placeholder="20"
                />
              </div>
              <div>
                <label className="block font-mono text-sm text-gray-400 mb-2">
                  DURATION
                </label>
                <select
                  value={couponDuration}
                  onChange={(e) => setCouponDuration(e.target.value)}
                  className="retro-input"
                >
                  <option value="once">Once</option>
                  <option value="repeating">Repeating</option>
                  <option value="forever">Forever</option>
                </select>
              </div>
              <div className="flex gap-4">
                <button type="submit" className="flex-1 retro-button">
                  CREATE
                </button>
                <button
                  type="button"
                  onClick={() => setShowCouponModal(false)}
                  className="flex-1 retro-button-secondary"
                >
                  CANCEL
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Refund Modal */}
      {showRefundModal && selectedCustomer && (
        <RefundModal
          customer={selectedCustomer}
          onClose={() => setShowRefundModal(false)}
          onRefund={handleRefund}
        />
      )}

      {/* Invoice Modal */}
      {showInvoiceModal && selectedCustomer && (
        <InvoiceModal
          customer={selectedCustomer}
          onClose={() => setShowInvoiceModal(false)}
          onCreate={handleCreateInvoice}
        />
      )}
    </main>
  )
}

function RefundModal({
  customer,
  onClose,
  onRefund,
}: {
  customer: Customer
  onClose: () => void
  onRefund: (amount: number, reason: string) => void
}) {
  const [amount, setAmount] = useState('')
  const [reason, setReason] = useState('')

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="retro-card max-w-md mx-4">
        <h3 className="font-pixel text-xl text-retro-pink mb-4">
          PROCESS REFUND
        </h3>
        <p className="font-mono text-sm text-gray-400 mb-4">
          Refund for: {customer.email}
        </p>
        <div className="space-y-4">
          <div>
            <label className="block font-mono text-sm text-gray-400 mb-2">
              AMOUNT ($)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="retro-input"
              placeholder="0.00"
            />
          </div>
          <div>
            <label className="block font-mono text-sm text-gray-400 mb-2">
              REASON
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="retro-input"
              placeholder="Customer request"
            />
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => onRefund(parseFloat(amount), reason)}
              className="flex-1 retro-button"
            >
              REFUND
            </button>
            <button onClick={onClose} className="flex-1 retro-button-secondary">
              CANCEL
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function InvoiceModal({
  customer,
  onClose,
  onCreate,
}: {
  customer: Customer
  onClose: () => void
  onCreate: (amount: number, description: string) => void
}) {
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
      <div className="retro-card max-w-md mx-4">
        <h3 className="font-pixel text-xl text-retro-yellow mb-4">
          CREATE INVOICE
        </h3>
        <p className="font-mono text-sm text-gray-400 mb-4">
          Invoice for: {customer.email}
        </p>
        <div className="space-y-4">
          <div>
            <label className="block font-mono text-sm text-gray-400 mb-2">
              AMOUNT ($)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="retro-input"
              placeholder="0.00"
            />
          </div>
          <div>
            <label className="block font-mono text-sm text-gray-400 mb-2">
              DESCRIPTION
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="retro-input"
              placeholder="Additional services"
            />
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => onCreate(parseFloat(amount), description)}
              className="flex-1 retro-button"
            >
              CREATE
            </button>
            <button onClick={onClose} className="flex-1 retro-button-secondary">
              CANCEL
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
