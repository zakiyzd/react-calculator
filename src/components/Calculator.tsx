import React, { useState, useEffect } from 'react';
import './Calculator.css';

const Calculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [lastResult, setLastResult] = useState('');

  const buttons = [
    'C', '⌫', '±', '÷',
    '7', '8', '9', '×',
    '4', '5', '6', '-',
    '1', '2', '3', '+',
    '0', '.', '=',
  ];

  // Mapping untuk operator keyboard
  const operatorMap: { [key: string]: string } = {
    '/': '÷',
    '*': '×',
    '-': '-',
    '+': '+',
    'Enter': '=',
    'Escape': 'C',
    'Backspace': '⌫',
    ',': '.',
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    const { key } = event;
    
    // Mencegah default behavior untuk beberapa tombol
    if (['+', '-', '*', '/', '=', 'Enter'].includes(key)) {
      event.preventDefault();
    }

    // Handle angka dan operator
    if (/^[0-9.]$/.test(key) || key in operatorMap) {
      const mappedKey = operatorMap[key] || key;
      handleButtonClick(mappedKey);
    }
  };

  useEffect(() => {
    // Menambahkan event listener saat komponen mount
    window.addEventListener('keydown', handleKeyDown);

    // Membersihkan event listener saat komponen unmount
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [display, equation]); // Dependencies untuk memastikan fungsi selalu up-to-date

  const handleButtonClick = (value: string) => {
    switch (value) {
      case 'C':
        setDisplay('0');
        setEquation('');
        setLastResult('');
        break;

      case '⌫':
        if (display.length > 1) {
          setDisplay(display.slice(0, -1));
        } else {
          setDisplay('0');
        }
        break;

      case '±':
        setDisplay(display.startsWith('-') ? display.slice(1) : '-' + display);
        break;

      case '%':
        const percent = parseFloat(display) / 100;
        setDisplay(percent.toString());
        break;

      case '=':
        try {
          // Replace × and ÷ with * and / for evaluation
          const evalEquation = equation.replace(/×/g, '*').replace(/÷/g, '/');
          const result = eval(evalEquation + display);
          setLastResult(result.toString());
          setDisplay(result.toString());
          setEquation('');
        } catch (error) {
          setDisplay('Error');
        }
        break;

      case '+':
      case '-':
      case '×':
      case '÷':
        setEquation(equation + display + ' ' + value + ' ');
        setDisplay('0');
        break;

      case '.':
        if (!display.includes('.')) {
          setDisplay(display + '.');
        }
        break;

      default:
        // Hilangkan titik ribuan sebelum menambah angka baru
        const rawDisplay = display.replace(/\./g, '');
        if (rawDisplay === '0' && value !== '0') {
          setDisplay(value);
        } else if (rawDisplay === '0' && value === '0') {
          return;
        } else {
          setDisplay(rawDisplay + value);
        }
        break;
    }
  };

  // Fungsi untuk format angka dengan titik ribuan
  function formatNumber(value: string): string {
    // Pisahkan angka dan desimal
    const [integer, decimal] = value.split('.');
    // Format integer dengan titik ribuan
    const formattedInt = integer.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    // Gabungkan kembali dengan desimal jika ada
    return decimal !== undefined ? `${formattedInt},${decimal}` : formattedInt;
  }

  return (
    <div className="calculator-container">
      <div className="calculator">
        {/* Display */}
        <div className="display">
          <div className="equation">
            {equation || '\u00A0'}
          </div>
          <div className="result">
            {formatNumber(display)}
          </div>
        </div>

        {/* Keypad */}
        <div className="keypad">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => handleButtonClick(btn)}
              className={`
                button
                ${btn === '=' ? 'equals' : ''}
                ${['÷', '×', '-', '+'].includes(btn) ? 'operator' : ''}
                ${['C', '±', '%'].includes(btn) ? 'function' : ''}
              `}
            >
              {btn}
            </button>
          ))}
        </div>

        {/* Calculator Name */}
        <div className="calculator-name">
          MODERN CALCULATOR
        </div>
      </div>
    </div>
  );
};

export default Calculator;