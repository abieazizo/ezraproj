'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Calculator, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface MortgageCalculatorProps {
  propertyPrice: number
}

function formatAED(n: number): string {
  return `AED ${Math.round(n).toLocaleString()}`
}

export function MortgageCalculator({ propertyPrice }: MortgageCalculatorProps) {
  const [price] = useState(propertyPrice)
  const [downPaymentPct, setDownPaymentPct] = useState(25)
  const [loanTerm, setLoanTerm] = useState(25)
  const [interestRate, setInterestRate] = useState(4.5)

  const calculation = useMemo(() => {
    const downPayment = price * (downPaymentPct / 100)
    const loanAmount = price - downPayment
    const monthlyRate = interestRate / 12 / 100
    const totalMonths = loanTerm * 12

    let monthlyPayment: number
    if (monthlyRate === 0) {
      monthlyPayment = loanAmount / totalMonths
    } else {
      monthlyPayment =
        (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1)
    }

    const totalPayment = monthlyPayment * totalMonths
    const totalInterest = totalPayment - loanAmount

    return {
      downPayment,
      loanAmount,
      monthlyPayment,
      totalInterest,
      totalPayment,
    }
  }, [price, downPaymentPct, loanTerm, interestRate])

  const principalPct = calculation.loanAmount / (calculation.loanAmount + calculation.totalInterest)
  const interestPct = 1 - principalPct
  const principalDeg = Math.round(principalPct * 360)

  const terms = [5, 10, 15, 20, 25]

  return (
    <div className="rounded-xl border border-brand-navy/5 bg-white p-5 shadow-card">
      <div className="mb-4 flex items-center gap-2">
        <Calculator className="h-5 w-5 text-brand-gold" />
        <h3 className="font-display text-lg font-bold text-brand-navy">Mortgage Calculator</h3>
      </div>

      <div className="space-y-5">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-sm">
            <span className="text-brand-slate">Property Price</span>
            <span className="font-semibold text-brand-navy">{formatAED(price)}</span>
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-sm">
            <span className="text-brand-slate">Down Payment</span>
            <span className="font-semibold text-brand-navy">{downPaymentPct}%</span>
          </div>
          <input
            type="range"
            min={20}
            max={60}
            step={5}
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-cream accent-brand-gold"
          />
          <div className="mt-1 flex justify-between text-[10px] text-brand-slate">
            <span>20%</span>
            <span>60%</span>
          </div>
        </div>

        <div>
          <span className="mb-1.5 block text-sm text-brand-slate">Loan Term</span>
          <div className="flex gap-1.5">
            {terms.map((t) => (
              <button
                key={t}
                onClick={() => setLoanTerm(t)}
                className={cn(
                  'flex-1 rounded-lg py-2 text-xs font-medium transition-colors',
                  loanTerm === t
                    ? 'bg-brand-navy text-white'
                    : 'bg-brand-cream text-brand-navy hover:bg-brand-cream-200'
                )}
              >
                {t}yr
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-sm">
            <span className="text-brand-slate">Interest Rate</span>
            <span className="font-semibold text-brand-navy">{interestRate.toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min={2.5}
            max={8}
            step={0.1}
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-full bg-brand-cream accent-brand-gold"
          />
          <div className="mt-1 flex justify-between text-[10px] text-brand-slate">
            <span>2.5%</span>
            <span>8.0%</span>
          </div>
        </div>

        <div className="h-px bg-brand-navy/10" />

        {/* Donut Chart */}
        <div className="flex items-center justify-center gap-6">
          <div
            className="relative flex h-28 w-28 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(#0A1628 0deg ${principalDeg}deg, #C9A84C ${principalDeg}deg 360deg)`,
            }}
          >
            <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-white">
              <span className="text-[10px] text-brand-slate">Monthly</span>
              <span className="font-display text-sm font-bold text-brand-gold">
                {formatAED(calculation.monthlyPayment)}
              </span>
            </div>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-brand-navy" />
              <span className="text-brand-slate">Principal</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-brand-gold" />
              <span className="text-brand-slate">Interest</span>
            </div>
          </div>
        </div>

        <div className="space-y-2.5 rounded-lg bg-brand-cream/50 p-3">
          <div className="flex justify-between text-sm">
            <span className="text-brand-slate">Down Payment</span>
            <span className="font-medium text-brand-navy">{formatAED(calculation.downPayment)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-brand-slate">Loan Amount</span>
            <span className="font-medium text-brand-navy">{formatAED(calculation.loanAmount)}</span>
          </div>
          <div className="h-px bg-brand-navy/10" />
          <div className="flex justify-between text-sm">
            <span className="text-brand-slate">Total Interest</span>
            <span className="font-medium text-brand-navy">{formatAED(calculation.totalInterest)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-brand-slate">Total Payment</span>
            <span className="font-semibold text-brand-navy">{formatAED(calculation.totalPayment)}</span>
          </div>
        </div>

        <Link
          href="/contact?inquiry=mortgage"
          className="group flex w-full items-center justify-center gap-2 rounded-lg bg-brand-gold py-3 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-gold-400"
        >
          Apply for Pre-Approval
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  )
}
