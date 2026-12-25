import { useState } from 'react';
import { X, Delete } from 'lucide-react';

interface ScientificCalculatorProps {
  onClose: () => void;
}

function safeEval(expr: string): string {
  try {
    // Convert math expressions safely without raw arbitrary code
    let e = expr
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, 'Math.PI')
      .replace(/\be\b/g, 'Math.E')
      .replace(/√\(/g, 'Math.sqrt(')
      .replace(/sin\(/g, 'Math.sin(')
      .replace(/cos\(/g, 'Math.cos(')
      .replace(/tan\(/g, 'Math.tan(')
      .replace(/ln\(/g, 'Math.log(')
      .replace(/log\(/g, 'Math.log10(')
      .replace(/\^/g, '**');

    // Allow only safe characters after replacement
    const stripped = e.replace(/Math\.(PI|E|sqrt|sin|cos|tan|log10|log)/g, '');
    if (/[^0-9+\-*/().,\s]/.test(stripped)) {
      return 'Error';
    }
    const fn = new Function(`"use strict"; return (${e});`);
    const result = fn();
    if (typeof result !== 'number' || !Number.isFinite(result)) {
      return 'Error';
    }
    return Number(result.toPrecision(10)).toString();
  } catch {
    return 'Error';
  }
}

export function ScientificCalculator({ onClose }: ScientificCalculatorProps) {
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('0');
  const [isDeg, setIsDeg] = useState(false);

  const append = (val: string) => {
    setExpr((prev) => (prev === 'Error' ? val : prev + val));
  };

  const evaluate = () => {
    if (!expr.trim()) return;
    let toEval = expr;
    if (isDeg) {
      toEval = toEval
        .replace(/sin\(/g, 'sin((Math.PI/180)*')
        .replace(/cos\(/g, 'cos((Math.PI/180)*')
        .replace(/tan\(/g, 'tan((Math.PI/180)*');
    }
    const out = safeEval(toEval);
    setResult(out);
  };

  const btn =
    'h-9 rounded-lg border border-[#E4E2DC] bg-[#FAF9F6] hover:bg-[#EEF2FF] hover:border-[#C7D2FE] text-xs font-mono font-semibold text-[#0F172A] transition-colors cursor-pointer';
  const fnBtn =
    'h-8 rounded-lg border border-[#E4E2DC] bg-[#F4F2ED] hover:bg-[#EEF2FF] text-[11px] font-mono text-[#334155] transition-colors cursor-pointer';

  return (
    <div className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-5 sm:right-5 z-50 sm:w-72 rounded-2xl border border-[#C9C6BC] bg-white shadow-[0_20px_50px_rgba(15,23,42,0.22)] overflow-hidden">
      <div className="px-3.5 py-2.5 bg-[#0F172A] text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold tracking-tight">GATE Calculator</span>
          <button
            onClick={() => setIsDeg((d) => !d)}
            className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/15 hover:bg-white/25 cursor-pointer"
            title="Toggle Radians / Degrees"
          >
            {isDeg ? 'DEG' : 'RAD'}
          </button>
        </div>
        <button
          onClick={onClose}
          className="text-slate-300 hover:text-white cursor-pointer"
          title="Close calculator"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-3 space-y-2.5">
        <div className="rounded-xl bg-[#FAF9F6] border border-[#E4E2DC] px-3 py-2 text-right font-mono">
          <div className="text-[11px] text-[#64748B] truncate min-h-[16px]">
            {expr || '\u00A0'}
          </div>
          <div className="text-lg font-bold text-[#0F172A] truncate">{result}</div>
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {['sin(', 'cos(', 'tan(', 'ln(', 'log('].map((f) => (
            <button key={f} onClick={() => append(f)} className={fnBtn}>
              {f.replace('(', '')}
            </button>
          ))}
          {['√(', '^', 'π', 'e', '('].map((f) => (
            <button key={f} onClick={() => append(f)} className={fnBtn}>
              {f.replace('(', '')}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-4 gap-1.5">
          <button
            onClick={() => {
              setExpr('');
              setResult('0');
            }}
            className="h-9 rounded-lg border border-[#FECACA] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-xs font-mono font-semibold text-[#B91C1C] cursor-pointer"
          >
            AC
          </button>
          <button
            onClick={() => setExpr((prev) => prev.slice(0, -1))}
            className={`${btn} flex items-center justify-center`}
            title="Backspace"
          >
            <Delete className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => append(')')} className={btn}>
            )
          </button>
          <button onClick={() => append('÷')} className={`${btn} text-[#1D4ED8]`}>
            ÷
          </button>

          {['7', '8', '9'].map((n) => (
            <button key={n} onClick={() => append(n)} className={btn}>
              {n}
            </button>
          ))}
          <button onClick={() => append('×')} className={`${btn} text-[#1D4ED8]`}>
            ×
          </button>

          {['4', '5', '6'].map((n) => (
            <button key={n} onClick={() => append(n)} className={btn}>
              {n}
            </button>
          ))}
          <button onClick={() => append('−')} className={`${btn} text-[#1D4ED8]`}>
            −
          </button>

          {['1', '2', '3'].map((n) => (
            <button key={n} onClick={() => append(n)} className={btn}>
              {n}
            </button>
          ))}
          <button onClick={() => append('+')} className={`${btn} text-[#1D4ED8]`}>
            +
          </button>

          <button onClick={() => append('0')} className={`${btn} col-span-2`}>
            0
          </button>
          <button onClick={() => append('.')} className={btn}>
            .
          </button>
          <button
            onClick={evaluate}
            className="h-9 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-mono font-bold cursor-pointer"
          >
            =
          </button>
        </div>
      </div>
    </div>
  );
}
