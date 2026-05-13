import { useMemo, useState } from 'react';
import { Banknote, RefreshCw, AlertCircle } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import useExchangeRates from '../../hooks/useExchangeRates';

const PREFERRED_CURRENCIES = ['USD', 'EUR', 'CNY', 'RUB', 'JPY', 'GBP', 'KRW'];

function pick(obj, keys) {
  for (const key of keys) {
    if (obj?.[key] !== undefined && obj[key] !== null) return obj[key];
  }
  return undefined;
}

function normalize(rate) {
  const bank = pick(rate, ['bank', 'bank_name', 'bankName', 'source']);
  const currency = pick(rate, ['currency', 'currency_code', 'currencyCode', 'code']);
  const buy = pick(rate, ['buy', 'buy_rate', 'buyRate', 'cash_buy', 'cashBuy']);
  const sell = pick(rate, ['sell', 'sell_rate', 'sellRate', 'cash_sell', 'cashSell']);
  const date = pick(rate, ['date', 'updated_at', 'updatedAt', 'timestamp', 'created_at']);
  return { bank, currency, buy, sell, date };
}

function formatWhen(value) {
  if (!value) return '';
  try {
    const date = value instanceof Date ? value : parseISO(String(value));
    if (Number.isNaN(date.getTime())) return '';
    return format(date, 'MM/dd HH:mm');
  } catch {
    return '';
  }
}

function formatRate(value) {
  if (value === undefined || value === null || value === '') return '—';
  const num = Number(value);
  if (Number.isNaN(num)) return String(value);
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function ExchangeRatesPanel() {
  const { rates, loading, error, updatedAt, refresh } = useExchangeRates({ refreshIntervalMs: 5 * 60 * 1000 });
  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  const { availableCurrencies, byCurrency } = useMemo(() => {
    const map = new Map();
    for (const raw of rates) {
      const n = normalize(raw);
      if (!n.currency || !n.bank) continue;
      const key = String(n.currency).toUpperCase();
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(n);
    }
    const ordered = [
      ...PREFERRED_CURRENCIES.filter(c => map.has(c)),
      ...Array.from(map.keys()).filter(c => !PREFERRED_CURRENCIES.includes(c)).sort(),
    ];
    return { availableCurrencies: ordered, byCurrency: map };
  }, [rates]);

  const activeCurrency = byCurrency.has(selectedCurrency)
    ? selectedCurrency
    : availableCurrencies[0];
  const rows = activeCurrency ? byCurrency.get(activeCurrency) || [] : [];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between gap-2 p-4 sm:p-5 border-b border-gray-100">
        <div className="flex items-center gap-2 min-w-0">
          <Banknote size={20} className="text-emerald-600 shrink-0" />
          <h2 className="font-bold text-gray-900 truncate">Валютын ханш (Exchange Rates)</h2>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          {updatedAt && (
            <span className="hidden sm:inline text-xs text-gray-400">
              {formatWhen(updatedAt)}
            </span>
          )}
          <button
            onClick={refresh}
            disabled={loading}
            className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500 disabled:opacity-50"
            aria-label="Refresh"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {availableCurrencies.length > 0 && (
        <div className="flex flex-wrap gap-1.5 px-4 sm:px-5 pt-3">
          {availableCurrencies.map(code => (
            <button
              key={code}
              onClick={() => setSelectedCurrency(code)}
              className={`text-xs font-medium px-2.5 py-1 rounded-full border transition-colors ${
                code === activeCurrency
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      )}

      <div className="p-4 sm:p-5">
        {error ? (
          <div className="flex items-start gap-2 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
            <AlertCircle size={16} className="shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="font-medium">Ханш татаж чадсангүй</p>
              <p className="text-xs text-red-500 break-words">{error.message}</p>
            </div>
          </div>
        ) : loading && rates.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">Уншиж байна...</p>
        ) : rows.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">Ханшийн мэдээлэл байхгүй</p>
        ) : (
          <div className="overflow-x-auto -mx-4 sm:-mx-5 px-4 sm:px-5">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-gray-500 border-b border-gray-100">
                  <th className="py-2 pr-4 font-medium">Банк</th>
                  <th className="py-2 pr-4 font-medium text-right">Авах (Buy)</th>
                  <th className="py-2 pr-4 font-medium text-right">Зарах (Sell)</th>
                  <th className="py-2 font-medium text-right hidden sm:table-cell">Огноо</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {rows.map((row, idx) => (
                  <tr key={`${row.bank}-${idx}`} className="hover:bg-gray-50">
                    <td className="py-2 pr-4 text-gray-700">{row.bank}</td>
                    <td className="py-2 pr-4 text-right font-mono tabular-nums text-gray-900">{formatRate(row.buy)}</td>
                    <td className="py-2 pr-4 text-right font-mono tabular-nums text-gray-900">{formatRate(row.sell)}</td>
                    <td className="py-2 text-right text-xs text-gray-400 hidden sm:table-cell">
                      {row.date ? formatWhen(row.date) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
