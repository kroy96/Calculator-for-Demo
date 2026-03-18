/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, History, Trash2 } from 'lucide-react';

export default function App() {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isError, setIsError] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const handleNumber = (num: string) => {
    if (isError) reset();
    setDisplay(prev => (prev === '0' ? num : prev + num));
  };

  const handleOperator = (op: string) => {
    if (isError) return;
    setEquation(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      const fullEquation = equation + display;
      const result = new Function(`return ${fullEquation}`)();
      
      if (!isFinite(result)) throw new Error('DIV_BY_ZERO');
      
      const resultStr = String(Number(result.toFixed(8)));
      setHistory(prev => [fullEquation + ' = ' + resultStr, ...prev].slice(0, 5));
      setDisplay(resultStr);
      setEquation('');
      setIsError(false);
    } catch (err) {
      setIsError(true);
      setDisplay('Error');
    }
  };

  const reset = () => {
    setDisplay('0');
    setEquation('');
    setIsError(false);
  };

  const buttons = [
    { label: 'C', action: reset, className: 'col-span-2 text-red-500' },
    { label: '/', action: () => handleOperator('/'), className: 'btn-operator' },
    { label: '*', action: () => handleOperator('*'), className: 'btn-operator' },
    { label: '7', action: () => handleNumber('7') },
    { label: '8', action: () => handleNumber('8') },
    { label: '9', action: () => handleNumber('9') },
    { label: '-', action: () => handleOperator('-'), className: 'btn-operator' },
    { label: '4', action: () => handleNumber('4') },
    { label: '5', action: () => handleNumber('5') },
    { label: '6', action: () => handleNumber('6') },
    { label: '+', action: () => handleOperator('+'), className: 'btn-operator' },
    { label: '1', action: () => handleNumber('1') },
    { label: '2', action: () => handleNumber('2') },
    { label: '3', action: () => handleNumber('3') },
    { label: '=', action: calculate, className: 'row-span-2 btn-accent' },
    { label: '0', action: () => handleNumber('0'), className: 'col-span-2' },
    { label: '.', action: () => handleNumber('.') },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#f8f9fa]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm calc-container p-8"
      >
        <header className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calculator size={20} className="text-gray-400" />
            <span className="text-sm font-semibold tracking-tight text-gray-800">Calculator</span>
          </div>
          <button 
            onClick={() => setHistory([])}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Trash2 size={16} className="text-gray-400" />
          </button>
        </header>

        <div className="display-area mb-8">
          <div className="text-sm font-medium text-gray-400 h-6 mb-1">
            {equation}
          </div>
          <div className={`text-5xl font-light tracking-tight truncate ${isError ? 'text-red-500' : 'text-gray-900'}`}>
            {display}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {buttons.map((btn, i) => (
            <button
              key={i}
              onClick={btn.action}
              className={`btn-minimal h-16 text-xl flex items-center justify-center ${btn.className || ''}`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {history.length > 0 && (
          <div className="mt-10 pt-6 border-t border-gray-100">
            <div className="flex items-center gap-2 mb-4 text-gray-400">
              <History size={14} />
              <span className="text-[10px] font-bold uppercase tracking-widest">Recent</span>
            </div>
            <div className="space-y-2">
              {history.map((entry, i) => (
                <div key={i} className="text-xs text-gray-500 font-medium">
                  {entry}
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      <div className="mt-8 text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em]">
        Minimal Utility v2.0
      </div>
    </div>
  );
}
