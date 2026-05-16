const qrPattern = [
  '111111100101111111',
  '100000101010100001',
  '101110100101101101',
  '101110101010101101',
  '101110100000101101',
  '100000101111100001',
  '111111101010111111',
  '000000001101000000',
  '101101110010011011',
  '010011001101100110',
  '111000111010011010',
  '001101000111000101',
  '101011101001111001',
  '000000001010000000',
  '111111100110101011',
  '100000101001001010',
  '101110100111111001',
  '100000101000010011',
  '111111101101001101',
]

function PaymentScanner({
  amount,
  title = 'Scan to pay online',
  subtitle = 'Use any UPI app to complete your payment.',
  upiId = 'care@doctorpay',
  payeeName = 'Doctor Appointment Care',
  compact = false,
}) {
  return (
    <section className={`rounded-[28px] border border-emerald-200 bg-emerald-50 text-slate-900 ${compact ? 'p-4' : 'p-5'}`}>
      <div className={`${compact ? 'gap-4' : 'gap-6'} grid items-center md:grid-cols-[auto_1fr]`}>
        <div className={`rounded-[24px] bg-white shadow-sm ${compact ? 'p-3' : 'p-4'}`}>
          <div className="grid grid-cols-[repeat(19,minmax(0,1fr))] gap-1">
            {qrPattern.join('').split('').map((cell, index) => (
              <span
                key={`${cell}-${index}`}
                className={`h-2.5 w-2.5 rounded-[2px] ${cell === '1' ? 'bg-slate-900' : 'bg-emerald-100'}`}
              />
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-emerald-700">Online payment</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{subtitle}</p>
          <div className="mt-4 rounded-[22px] bg-white/80 p-4 text-sm text-slate-700">
            <p className="font-semibold text-slate-900">Amount: ${amount}</p>
            <p className="mt-1">UPI ID: {upiId}</p>
            <p className="mt-1">Payee: {payeeName}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PaymentScanner
