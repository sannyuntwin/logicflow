import { useState } from 'react'
import { motion } from 'framer-motion'

const evaluateGate = (gateType, a, b) => {
  switch (gateType) {
    case 'AND':
      return a & b
    case 'OR':
      return a | b
    case 'XOR':
      return a ^ b
    case 'NAND':
      return Number(!(a & b))
    case 'NOR':
      return Number(!(a | b))
    case 'XNOR':
      return Number(!(a ^ b))
    case 'NOT':
      return a === 0 ? 1 : 0
    default:
      return a & b
  }
}

function SignalPath({ d, active, color, delay = 0 }) {
  return (
    <>
      <path d={d} stroke="#334155" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <motion.path
        d={d}
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        initial={false}
        animate={
          active
            ? {
                opacity: [0.25, 1, 0.35],
                pathLength: [0.2, 1, 1],
              }
            : {
                opacity: 0.07,
                pathLength: 1,
              }
        }
        transition={{ duration: 1.2, repeat: active ? Infinity : 0, ease: 'easeInOut', delay }}
      />
    </>
  )
}

function LogicGate({ gateType, inputA, inputB, output }) {
  const getGateShape = () => {
    switch (gateType) {
      case 'AND':
        return {
          mainPath: 'M150 40 H200 A60 60 0 0 1 200 160 H150 Z',
          extraPath: null,
          inputEndX: 150,
          outputStartX: 260,
          labelX: 190,
          bubbleX: null,
        }
      case 'NAND':
        return {
          mainPath: 'M150 40 H200 A60 60 0 0 1 200 160 H150 Z',
          extraPath: null,
          inputEndX: 150,
          outputStartX: 276,
          labelX: 190,
          bubbleX: 268,
        }
      case 'OR':
        return {
          mainPath: 'M130 40 C170 58, 212 76, 250 100 C212 124, 170 142, 130 160 C150 132, 150 68, 130 40 Z',
          extraPath: null,
          inputEndX: 136,
          outputStartX: 250,
          labelX: 186,
          bubbleX: null,
        }
      case 'NOR':
        return {
          mainPath: 'M130 40 C170 58, 212 76, 250 100 C212 124, 170 142, 130 160 C150 132, 150 68, 130 40 Z',
          extraPath: null,
          inputEndX: 136,
          outputStartX: 266,
          labelX: 186,
          bubbleX: 258,
        }
      case 'XOR':
        return {
          mainPath: 'M140 40 C178 58, 218 76, 250 100 C218 124, 178 142, 140 160 C158 132, 158 68, 140 40 Z',
          extraPath: 'M118 40 C136 70, 136 130, 118 160',
          inputEndX: 132,
          outputStartX: 250,
          labelX: 190,
          bubbleX: null,
        }
      case 'XNOR':
        return {
          mainPath: 'M140 40 C178 58, 218 76, 250 100 C218 124, 178 142, 140 160 C158 132, 158 68, 140 40 Z',
          extraPath: 'M118 40 C136 70, 136 130, 118 160',
          inputEndX: 132,
          outputStartX: 266,
          labelX: 190,
          bubbleX: 258,
        }
      case 'NOT':
        return {
          mainPath: 'M150 65 L150 135 L215 100 Z',
          extraPath: null,
          inputEndX: 150,
          outputStartX: 233,
          labelX: 176,
          bubbleX: 223,
        }
      default:
        return {
          mainPath: 'M150 40 H200 A60 60 0 0 1 200 160 H150 Z',
          extraPath: null,
          inputEndX: 150,
          outputStartX: 260,
          labelX: 190,
          bubbleX: null,
        }
    }
  }

  const getGateColor = () => {
    switch (gateType) {
      case 'AND': return '#3b82f6'
      case 'NAND': return '#60a5fa'
      case 'OR': return '#f59e0b'
      case 'NOR': return '#fb923c'
      case 'XOR': return '#8b5cf6'
      case 'XNOR': return '#a78bfa'
      case 'NOT': return '#ef4444'
      default: return '#3b82f6'
    }
  }
  const gateShape = getGateShape()

  return (
    <div className="flex h-full bg-slate-900/55 p-2">
      <div className="flex w-full flex-col">
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">{gateType} Gate</h3>
        <svg viewBox="0 0 400 200" className="flex-1 w-full">
          <defs>
            <linearGradient id="gateFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#1e293b" />
            </linearGradient>
          </defs>

          {/* Input paths */}
          {gateType !== 'NOT' && (
            <>
              <SignalPath d={`M40 60 H${gateShape.inputEndX}`} active={inputA === 1} color="#3b82f6" delay={0.1} />
              <SignalPath d={`M40 140 H${gateShape.inputEndX}`} active={inputB === 1} color="#3b82f6" delay={0.2} />
            </>
          )}
          {gateType === 'NOT' && (
            <SignalPath d={`M40 100 H${gateShape.inputEndX}`} active={inputA === 1} color="#3b82f6" delay={0.1} />
          )}

          {/* Logic Gate */}
          <path
            d={gateShape.mainPath}
            fill="url(#gateFill)"
            stroke={getGateColor()}
            strokeWidth="2.5"
          />

          {gateShape.extraPath && (
            <path
              d={gateShape.extraPath}
              fill="none"
              stroke={getGateColor()}
              strokeWidth="2.5"
            />
          )}
          
          {/* Inversion bubble for NOT/NAND/NOR/XNOR */}
          {gateShape.bubbleX && (
            <circle cx={gateShape.bubbleX} cy="100" r="8" fill="url(#gateFill)" stroke={getGateColor()} strokeWidth="2.5" />
          )}

          <text x={gateShape.labelX} y="105" textAnchor="middle" fill="#93c5fd" className="font-mono text-[16px]">{gateType}</text>

          {/* Output path */}
          <SignalPath 
            d={`M${gateShape.outputStartX} 100 H360`} 
            active={output === 1} 
            color="#10b981" 
            delay={0.4} 
          />

          {/* Labels */}
          <text x="20" y="64" fill="#cbd5e1" className="font-mono text-[14px]">A={inputA}</text>
          {gateType !== 'NOT' && <text x="20" y="144" fill="#cbd5e1" className="font-mono text-[14px]">B={inputB}</text>}
          <text x="365" y="104" fill="#86efac" className="font-mono text-[14px]">OUT={output}</text>
        </svg>
      </div>
    </div>
  )
}

function InputSwitch({ label, value, setValue, color }) {
  return (
    <div className="bg-slate-900/60 p-2">
      <div className="mb-3 flex items-center justify-between text-sm uppercase tracking-[0.12em]">
        <span className="text-slate-300">{label}</span>
        <span className="font-mono text-lg" style={{ color }}>
          {value}
        </span>
      </div>
      <button
        onClick={() => setValue(value === 0 ? 1 : 0)}
        className="w-full rounded-lg border px-4 py-2 font-mono text-sm font-semibold transition"
        style={{
          borderColor: color,
          color: color,
          background: value === 1 ? `${color}20` : 'transparent',
        }}
      >
        {value === 0 ? 'OFF (0)' : 'ON (1)'}
      </button>
    </div>
  )
}

function GateSelector({ gateType, setGateType }) {
  const gates = ['AND', 'OR', 'XOR', 'NOT', 'NAND', 'NOR', 'XNOR']
  return (
    <div className="bg-slate-900/60 p-2">
      <div className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">Gate Type</div>
      <div className="grid grid-cols-3 gap-1">
        {gates.map((gate) => (
          <button
            key={gate}
            onClick={() => setGateType(gate)}
            className={`rounded border px-2 py-1 text-xs font-mono font-semibold transition ${
              gateType === gate
                ? 'border-cyan-400 bg-cyan-400/20 text-cyan-300'
                : 'border-slate-600 text-slate-400 hover:border-slate-500'
            }`}
          >
            {gate}
          </button>
        ))}
      </div>
    </div>
  )
}

function App() {
  const [inputA, setInputA] = useState(0)
  const [inputB, setInputB] = useState(0)
  const [gateType, setGateType] = useState('AND')
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [currentPage, setCurrentPage] = useState('gates')
  const output = evaluateGate(gateType, inputA, inputB)
  const comingSoonModules = {
    alu: {
      title: 'ALU',
      blurb: 'Explore the mini calculator inside a CPU that combines logic gates and adders.',
      progress: 19,
      eta: 'Phase 4',
      accent: 'amber',
      lessons: ['Operation Selector', 'Bitwise + Arithmetic', 'Mini CPU Puzzle Mode'],
      milestones: [
        { name: 'Module Architecture', status: 'done' },
        { name: 'Operation Visual Map', status: 'active' },
        { name: 'Hands-On Problem Sets', status: 'next' },
      ],
    },
  }

  // Page components
  const LogicGatesPage = () => (
    <div className="grid h-full grid-cols-12 gap-0">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="col-span-12 bg-slate-900/60 p-2"
      >
        <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
          Logic Gate Simulator
        </h1>
        <p className="mt-1 text-xs text-slate-300">
          Select gate type and toggle inputs to see how different logic gates work.
        </p>
      </motion.header>

      {/* Input Switches */}
      <section className="col-span-2 flex flex-col gap-2">
        <GateSelector gateType={gateType} setGateType={setGateType} />
        <InputSwitch label="Input A" value={inputA} setValue={setInputA} color="#3b82f6" />
        {gateType !== 'NOT' && (
          <InputSwitch label="Input B" value={inputB} setValue={setInputB} color="#3b82f6" />
        )}
      </section>

      {/* Logic Gate */}
      <section className="col-span-6">
        <LogicGate gateType={gateType} inputA={inputA} inputB={inputB} output={output} />
      </section>

      {/* Truth Table */}
      <section className="col-span-4 bg-slate-900/55 p-2">
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">
          {gateType} Truth Table
        </h3>
        <table className="w-full border-collapse text-left font-mono text-sm">
          <thead>
            <tr className="border-b border-slate-700 text-slate-300">
              <th className="px-3 py-2">A</th>
              {gateType !== 'NOT' && <th className="px-3 py-2">B</th>}
              <th className="px-3 py-2">Out</th>
            </tr>
          </thead>
          <tbody>
            {gateType === 'NOT' ? 
              [0, 1].map(a => (
                <tr
                  key={a}
                  className={`border-b border-slate-800/80 ${
                    inputA === a ? 'bg-slate-800/50' : 'text-slate-100'
                  }`}
                >
                  <td className="px-3 py-2">{a}</td>
                  <td className="px-3 py-2 text-emerald-300">{a === 0 ? 1 : 0}</td>
                </tr>
              ))
              :
              [0, 1].map(a =>
                [0, 1].map(b => {
                  const result = evaluateGate(gateType, a, b)
                  return (
                    <tr
                      key={`${a}-${b}`}
                      className={`border-b border-slate-800/80 ${
                        inputA === a && inputB === b ? 'bg-slate-800/50' : 'text-slate-100'
                      }`}
                    >
                      <td className="px-3 py-2">{a}</td>
                      <td className="px-3 py-2">{b}</td>
                      <td className="px-3 py-2 text-emerald-300">{result}</td>
                    </tr>
                  )
                })
              )
            }
          </tbody>
        </table>
      </section>
    </div>
  )

  const AddersPage = () => {
    const [bitA, setBitA] = useState(0)
    const [bitB, setBitB] = useState(0)
    const [carryIn, setCarryIn] = useState(0)
    const [adderType, setAdderType] = useState('half')
    
    // Half adder calculations
    const halfSum = bitA ^ bitB
    const halfCarry = bitA & bitB
    
    // Full adder calculations
    const fullSum = bitA ^ bitB ^ carryIn
    const fullCarry = (bitA & bitB) | (carryIn & (bitA ^ bitB))
    
    // 4-bit adder calculations
    const calculate4BitAdder = () => {
      const results = []
      let carry = 0
      
      for (let i = 0; i < 4; i++) {
        const a = i === 0 ? bitA : 0 // Simplified for demo
        const b = i === 0 ? bitB : 0
        const sum = a ^ b ^ carry
        carry = (a & b) | (carry & (a ^ b))
        results.push({ sum, carry: i === 3 ? carry : null })
      }
      
      return results
    }
  
  const bit4Results = calculate4BitAdder()

  return (
    <div className="grid h-full grid-cols-12 gap-0">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="col-span-12 bg-slate-900/60 p-2"
      >
        <h1 className="text-2xl font-semibold tracking-tight text-slate-100">
          Binary Adders
        </h1>
        <p className="mt-1 text-xs text-slate-300">
          Learn how logic gates combine to perform binary addition.
        </p>
      </motion.header>

      {/* Input Controls */}
      <section className="col-span-3 flex flex-col gap-2">
        <div className="bg-slate-900/60 p-2">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Adder Type</h3>
          <div className="grid grid-cols-1 gap-1">
            {['half', 'full', '4bit'].map((adder) => (
              <button
                key={adder}
                onClick={() => setAdderType(adder)}
                className={`rounded border px-2 py-1 text-xs font-mono font-semibold transition ${
                  adderType === adder
                    ? 'border-cyan-400 bg-cyan-400/20 text-cyan-300'
                    : 'border-slate-600 text-slate-400 hover:border-slate-500'
                }`}
              >
                {adder === 'half' ? 'Half Adder' : adder === 'full' ? 'Full Adder' : '4-Bit Adder'}
              </button>
            ))}
          </div>
        </div>
        
        <div className="bg-slate-900/60 p-2">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Input Bits</h3>
          <InputSwitch label="Bit A" value={bitA} setValue={setBitA} color="#3b82f6" />
          <InputSwitch label="Bit B" value={bitB} setValue={setBitB} color="#3b82f6" />
          {adderType === 'full' && (
            <InputSwitch label="Carry In" value={carryIn} setValue={setCarryIn} color="#f59e0b" />
          )}
        </div>
        
        <div className="bg-slate-900/60 p-2">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Results</h3>
          <div className="space-y-1 text-xs">
            {adderType === 'half' && (
              <>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sum:</span>
                  <span className="font-mono text-emerald-300">{halfSum}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Carry:</span>
                  <span className="font-mono text-orange-300">{halfCarry}</span>
                </div>
              </>
            )}
            {adderType === 'full' && (
              <>
                <div className="flex justify-between">
                  <span className="text-slate-400">Sum:</span>
                  <span className="font-mono text-emerald-300">{fullSum}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Carry Out:</span>
                  <span className="font-mono text-orange-300">{fullCarry}</span>
                </div>
              </>
            )}
            {adderType === '4bit' && (
              <>
                <div className="flex justify-between">
                  <span className="text-slate-400">Result:</span>
                  <span className="font-mono text-emerald-300">
                    {bit4Results.map(r => r.sum).join('')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Final Carry:</span>
                  <span className="font-mono text-orange-300">
                    {bit4Results[3]?.carry || 0}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Adder Display */}
      <section className="col-span-6 bg-slate-900/55 p-2">
        {adderType === 'half' && (
          <>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Half Adder</h3>
            <svg viewBox="0 0 400 300" className="w-full h-full">
              <defs>
                <linearGradient id="gateFill2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
              </defs>

              {/* Input paths for Half Adder */}
              <SignalPath d="M40 80 H120" active={bitA === 1} color="#3b82f6" delay={0.1} />
              <SignalPath d="M40 120 H120" active={bitB === 1} color="#3b82f6" delay={0.2} />
              
              {/* XOR Gate for Sum */}
              <path
                d="M120 60 L120 140 L170 140 A 30 30 0 0 0 170 60 Z"
                fill="url(#gateFill2)"
                stroke="#8b5cf6"
                strokeWidth="2"
              />
              <text x="145" y="105" textAnchor="middle" fill="#93c5fd" className="font-mono text-[12px]">XOR</text>
              <SignalPath d="M200 100 H280" active={halfSum === 1} color="#10b981" delay={0.4} />
              
              {/* AND Gate for Carry */}
              <path
                d="M120 160 L120 220 L170 220 A 30 30 0 0 0 170 160 Z"
                fill="url(#gateFill2)"
                stroke="#3b82f6"
                strokeWidth="2"
              />
              <text x="145" y="195" textAnchor="middle" fill="#93c5fd" className="font-mono text-[12px]">AND</text>
              <SignalPath d="M200 190 H280" active={halfCarry === 1} color="#f59e0b" delay={0.5} />
              
              {/* Labels */}
              <text x="20" y="84" fill="#cbd5e1" className="font-mono text-[12px]">A={bitA}</text>
              <text x="20" y="124" fill="#cbd5e1" className="font-mono text-[12px]">B={bitB}</text>
              <text x="285" y="104" fill="#86efac" className="font-mono text-[12px]">Sum={halfSum}</text>
              <text x="285" y="194" fill="#fbbf24" className="font-mono text-[12px]">Carry={halfCarry}</text>
            </svg>
          </>
        )}
        
        {adderType === 'full' && (
          <>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Full Adder</h3>
            <svg viewBox="0 0 450 350" className="w-full h-full">
              <defs>
                <linearGradient id="gateFill3" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
              </defs>

              {/* Input paths for Full Adder */}
              <SignalPath d="M40 60 H120" active={bitA === 1} color="#3b82f6" delay={0.1} />
              <SignalPath d="M40 100 H120" active={bitB === 1} color="#3b82f6" delay={0.2} />
              <SignalPath d="M40 140 H120" active={carryIn === 1} color="#f59e0b" delay={0.3} />
              
              {/* First XOR Gate */}
              <path
                d="M120 40 L120 120 L170 120 A 30 30 0 0 0 170 40 Z"
                fill="url(#gateFill3)"
                stroke="#8b5cf6"
                strokeWidth="2"
              />
              <text x="145" y="85" textAnchor="middle" fill="#93c5fd" className="font-mono text-[12px]">XOR</text>
              <SignalPath d="M200 80 H250" active={(bitA ^ bitB) === 1} color="#8b5cf6" delay={0.4} />
              
              {/* Second XOR Gate for Sum */}
              <path
                d="M250 60 L250 120 L300 120 A 30 30 0 0 0 300 60 Z"
                fill="url(#gateFill3)"
                stroke="#8b5cf6"
                strokeWidth="2"
              />
              <text x="275" y="95" textAnchor="middle" fill="#93c5fd" className="font-mono text-[12px]">XOR</text>
              <SignalPath d="M330 90 H400" active={fullSum === 1} color="#10b981" delay={0.6} />
              
              {/* First AND Gate */}
              <path
                d="M120 140 L120 200 L170 200 A 30 30 0 0 0 170 140 Z"
                fill="url(#gateFill3)"
                stroke="#3b82f6"
                strokeWidth="2"
              />
              <text x="145" y="175" textAnchor="middle" fill="#93c5fd" className="font-mono text-[12px]">AND</text>
              <SignalPath d="M200 170 H250" active={(bitA & bitB) === 1} color="#3b82f6" delay={0.5} />
              
              {/* Second AND Gate */}
              <path
                d="M250 140 L250 200 L300 200 A 30 30 0 0 0 300 140 Z"
                fill="url(#gateFill3)"
                stroke="#3b82f6"
                strokeWidth="2"
              />
              <text x="275" y="175" textAnchor="middle" fill="#93c5fd" className="font-mono text-[12px]">AND</text>
              <SignalPath d="M330 170 H350" active={(carryIn & (bitA ^ bitB)) === 1} color="#3b82f6" delay={0.7} />
              
              {/* OR Gate for Carry */}
              <path
                d="M350 150 Q 350 170, 350 190 Q 380 180, 400 170 Q 380 160, 350 150"
                fill="url(#gateFill3)"
                stroke="#f59e0b"
                strokeWidth="2"
              />
              <text x="375" y="175" textAnchor="middle" fill="#93c5fd" className="font-mono text-[12px]">OR</text>
              <SignalPath d="M400 170 H420" active={fullCarry === 1} color="#f59e0b" delay={0.8} />
              
              {/* Labels */}
              <text x="20" y="64" fill="#cbd5e1" className="font-mono text-[12px]">A={bitA}</text>
              <text x="20" y="104" fill="#cbd5e1" className="font-mono text-[12px]">B={bitB}</text>
              <text x="20" y="144" fill="#cbd5e1" className="font-mono text-[12px]">Cin={carryIn}</text>
              <text x="405" y="94" fill="#86efac" className="font-mono text-[12px]">Sum={fullSum}</text>
              <text x="425" y="174" fill="#fbbf24" className="font-mono text-[12px]">Cout={fullCarry}</text>
            </svg>
          </>
        )}
        
        {adderType === '4bit' && (
          <>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">4-Bit Adder</h3>
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="bg-slate-800/50 rounded-xl p-6 max-w-md">
                  <h4 className="text-lg font-semibold text-slate-200 mb-4">Multi-Bit Addition</h4>
                  <div className="space-y-3 text-left">
                    <div className="flex justify-between font-mono text-sm">
                      <span className="text-slate-400">A:</span>
                      <span className="text-blue-300">000{bitA}</span>
                    </div>
                    <div className="flex justify-between font-mono text-sm">
                      <span className="text-slate-400">B:</span>
                      <span className="text-blue-300">000{bitB}</span>
                    </div>
                    <div className="border-t border-slate-600 pt-2">
                      <div className="flex justify-between font-mono text-sm">
                        <span className="text-slate-400">Sum:</span>
                        <span className="text-emerald-300">
                          {bit4Results.map(r => r.sum).join('')}
                        </span>
                      </div>
                      <div className="flex justify-between font-mono text-sm">
                        <span className="text-slate-400">Carry:</span>
                        <span className="text-orange-300">
                          {bit4Results[3]?.carry || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-slate-400">
                    Chains multiple full adders to handle multi-bit binary numbers
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Truth Table */}
      <section className="col-span-3 bg-slate-900/55 p-2">
        <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">
          {adderType === 'half' ? 'Half Adder' : adderType === 'full' ? 'Full Adder' : '4-Bit'} Truth Table
        </h3>
        <table className="w-full border-collapse text-left font-mono text-sm">
          <thead>
            <tr className="border-b border-slate-700 text-slate-300">
              <th className="px-3 py-2">A</th>
              <th className="px-3 py-2">B</th>
              {adderType === 'full' && <th className="px-3 py-2">Cin</th>}
              <th className="px-3 py-2">Sum</th>
              <th className="px-3 py-2">Cout</th>
            </tr>
          </thead>
          <tbody>
            {adderType === 'half' && 
              [0, 1].map(a =>
                [0, 1].map(b => {
                  const sum = a ^ b
                  const carry = a & b
                  return (
                    <tr
                      key={`${a}-${b}`}
                      className={`border-b border-slate-800/80 ${
                        bitA === a && bitB === b ? 'bg-slate-800/50' : 'text-slate-100'
                      }`}
                    >
                      <td className="px-3 py-2">{a}</td>
                      <td className="px-3 py-2">{b}</td>
                      <td className="px-3 py-2 text-emerald-300">{sum}</td>
                      <td className="px-3 py-2 text-orange-300">{carry}</td>
                    </tr>
                  )
                })
              )
            }
            {adderType === 'full' && 
              [0, 1].map(a =>
                [0, 1].map(b =>
                  [0, 1].map(cin => {
                    const sum = a ^ b ^ cin
                    const carry = (a & b) | (cin & (a ^ b))
                    return (
                      <tr
                        key={`${a}-${b}-${cin}`}
                        className={`border-b border-slate-800/80 ${
                          bitA === a && bitB === b && carryIn === cin ? 'bg-slate-800/50' : 'text-slate-100'
                        }`}
                      >
                        <td className="px-3 py-2">{a}</td>
                        <td className="px-3 py-2">{b}</td>
                        <td className="px-3 py-2">{cin}</td>
                        <td className="px-3 py-2 text-emerald-300">{sum}</td>
                        <td className="px-3 py-2 text-orange-300">{carry}</td>
                      </tr>
                    )
                  })
                )
              )
            }
            {adderType === '4bit' && (
              <tr className="border-b border-slate-800/80 text-slate-100">
                <td colSpan="5" className="px-3 py-4 text-center text-xs">
                  Multi-bit addition builds on full adder circuits chained together.
                  Each bit position uses a full adder with carry propagation.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}

  const FlipFlopsPage = () => {
    const [flipFlopType, setFlipFlopType] = useState('sr')
    const [setInput, setSetInput] = useState(0)
    const [resetInput, setResetInput] = useState(0)
    const [dInput, setDInput] = useState(0)
    const [tInput, setTInput] = useState(0)
    const [qState, setQState] = useState(0)
    const [pulseCount, setPulseCount] = useState(0)
    const [isInvalid, setIsInvalid] = useState(false)
    const [lastAction, setLastAction] = useState('Ready to store a memory bit.')

    const applySrInputs = () => {
      if (setInput === 1 && resetInput === 1) {
        setIsInvalid(true)
        setLastAction('Invalid state: Set and Reset are both ON. Try turning one OFF.')
        return
      }

      setIsInvalid(false)
      if (setInput === 1) {
        setQState(1)
        setLastAction('Set input wrote a 1 into memory.')
      } else if (resetInput === 1) {
        setQState(0)
        setLastAction('Reset input cleared memory to 0.')
      } else {
        setLastAction('Both inputs are OFF, so memory holds its previous value.')
      }
    }

    const pulseClock = () => {
      setPulseCount((count) => count + 1)
      setIsInvalid(false)

      if (flipFlopType === 'd') {
        setQState(dInput)
        setLastAction(`Clock pulse captured D=${dInput} into memory.`)
        return
      }

      if (flipFlopType === 't') {
        setQState((current) => {
          const next = tInput === 1 ? (current === 1 ? 0 : 1) : current
          setLastAction(
            tInput === 1
              ? `Clock pulse toggled memory from ${current} to ${next}.`
              : 'Clock pulse arrived, but T is OFF, so memory holds.'
          )
          return next
        })
      }
    }

    const clearMemory = () => {
      setQState(0)
      setIsInvalid(false)
      setLastAction('Memory cleared to 0.')
    }

    const showSr = flipFlopType === 'sr'
    const showClockModes = flipFlopType === 'd' || flipFlopType === 't'

    return (
      <div className="grid h-full grid-cols-12 gap-0">
        <motion.header
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="col-span-12 bg-slate-900/60 p-2"
        >
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">Flip-Flops Memory Lab</h1>
          <p className="mt-1 text-xs text-slate-300">
            Flip-flops are tiny memory cells. They remember one bit: Q = 0 or Q = 1.
          </p>
        </motion.header>

        <section className="col-span-3 flex flex-col gap-2">
          <div className="bg-slate-900/60 p-2">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Flip-Flop Type</h3>
            <div className="grid grid-cols-1 gap-1">
              {[
                { id: 'sr', label: 'SR Latch' },
                { id: 'd', label: 'D Flip-Flop' },
                { id: 't', label: 'T Flip-Flop' },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setFlipFlopType(mode.id)
                    setIsInvalid(false)
                    setLastAction(`Switched to ${mode.label}.`)
                  }}
                  className={`rounded border px-2 py-1 text-xs font-mono font-semibold transition ${
                    flipFlopType === mode.id
                      ? 'border-cyan-400 bg-cyan-400/20 text-cyan-300'
                      : 'border-slate-600 text-slate-400 hover:border-slate-500'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/60 p-2">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Inputs</h3>

            {showSr && (
              <>
                <InputSwitch label="Set (S)" value={setInput} setValue={setSetInput} color="#22d3ee" />
                <InputSwitch label="Reset (R)" value={resetInput} setValue={setResetInput} color="#fb7185" />
                <button
                  type="button"
                  onClick={applySrInputs}
                  className="mt-2 w-full rounded border border-cyan-500/50 bg-cyan-900/20 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200 transition hover:bg-cyan-900/35"
                >
                  Apply SR Inputs
                </button>
              </>
            )}

            {flipFlopType === 'd' && <InputSwitch label="Data (D)" value={dInput} setValue={setDInput} color="#34d399" />}
            {flipFlopType === 't' && <InputSwitch label="Toggle (T)" value={tInput} setValue={setTInput} color="#f59e0b" />}

            {showClockModes && (
              <button
                type="button"
                onClick={pulseClock}
                className="mt-2 w-full rounded border border-violet-500/50 bg-violet-900/20 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-violet-200 transition hover:bg-violet-900/35"
              >
                Pulse Clock
              </button>
            )}

            <button
              type="button"
              onClick={clearMemory}
              className="mt-2 w-full rounded border border-slate-600 bg-slate-800/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-200 transition hover:border-slate-500"
            >
              Clear Memory
            </button>
          </div>

          <div className="bg-slate-900/60 p-2">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Memory State</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Q</span>
                <span className="font-mono text-emerald-300">{qState}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Q̅</span>
                <span className="font-mono text-cyan-300">{qState === 1 ? 0 : 1}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Clock Pulses</span>
                <span className="font-mono text-violet-300">{pulseCount}</span>
              </div>
              <div className="pt-2 text-xs text-slate-300">{lastAction}</div>
              {isInvalid && <div className="text-xs font-semibold text-rose-300">Warning: Invalid SR condition.</div>}
            </div>
          </div>
        </section>

        <section className="col-span-6 bg-slate-900/55 p-2">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">
            {flipFlopType === 'sr' ? 'SR Latch Signal View' : flipFlopType === 'd' ? 'D Flip-Flop Signal View' : 'T Flip-Flop Signal View'}
          </h3>

          <svg viewBox="0 0 560 320" className="h-full w-full">
            <defs>
              <linearGradient id="ffGateFill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
            </defs>

            {showSr && (
              <>
                <SignalPath d="M30 90 H200" active={setInput === 1} color="#22d3ee" delay={0.1} />
                <SignalPath d="M30 230 H200" active={resetInput === 1} color="#fb7185" delay={0.2} />
                <rect x="200" y="55" width="180" height="210" rx="18" fill="url(#ffGateFill)" stroke="#38bdf8" strokeWidth="2.3" />
                <text x="290" y="165" textAnchor="middle" fill="#bae6fd" className="font-mono text-[20px]">SR</text>
                <SignalPath d="M380 115 H530" active={qState === 1} color="#10b981" delay={0.35} />
                <SignalPath d="M380 205 H530" active={qState === 0} color="#a78bfa" delay={0.45} />
                <text x="15" y="95" fill="#bae6fd" className="font-mono text-[14px]">S={setInput}</text>
                <text x="15" y="235" fill="#fecdd3" className="font-mono text-[14px]">R={resetInput}</text>
              </>
            )}

            {flipFlopType === 'd' && (
              <>
                <SignalPath d="M30 120 H200" active={dInput === 1} color="#34d399" delay={0.1} />
                <SignalPath d="M30 220 H200" active={pulseCount > 0} color="#a78bfa" delay={0.2} />
                <rect x="200" y="70" width="180" height="180" rx="18" fill="url(#ffGateFill)" stroke="#34d399" strokeWidth="2.3" />
                <text x="290" y="165" textAnchor="middle" fill="#bbf7d0" className="font-mono text-[22px]">D</text>
                <SignalPath d="M380 160 H530" active={qState === 1} color="#10b981" delay={0.35} />
                <text x="12" y="124" fill="#bbf7d0" className="font-mono text-[14px]">D={dInput}</text>
                <text x="8" y="224" fill="#ddd6fe" className="font-mono text-[14px]">CLK pulse</text>
              </>
            )}

            {flipFlopType === 't' && (
              <>
                <SignalPath d="M30 120 H200" active={tInput === 1} color="#f59e0b" delay={0.1} />
                <SignalPath d="M30 220 H200" active={pulseCount > 0} color="#a78bfa" delay={0.2} />
                <rect x="200" y="70" width="180" height="180" rx="18" fill="url(#ffGateFill)" stroke="#f59e0b" strokeWidth="2.3" />
                <text x="290" y="165" textAnchor="middle" fill="#fde68a" className="font-mono text-[22px]">T</text>
                <SignalPath d="M380 160 H530" active={qState === 1} color="#10b981" delay={0.35} />
                <text x="12" y="124" fill="#fde68a" className="font-mono text-[14px]">T={tInput}</text>
                <text x="8" y="224" fill="#ddd6fe" className="font-mono text-[14px]">CLK pulse</text>
              </>
            )}

            <text x="535" y="164" fill="#86efac" className="font-mono text-[14px]">Q={qState}</text>
            <text x="505" y="210" fill="#c4b5fd" className="font-mono text-[14px]">Q̅={qState === 1 ? 0 : 1}</text>
          </svg>
        </section>

        <section className="col-span-3 bg-slate-900/55 p-2">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">Behavior Table</h3>
          <table className="w-full border-collapse text-left font-mono text-sm">
            <thead>
              {showSr && (
                <tr className="border-b border-slate-700 text-slate-300">
                  <th className="px-2 py-2">S</th>
                  <th className="px-2 py-2">R</th>
                  <th className="px-2 py-2">Next Q</th>
                </tr>
              )}
              {flipFlopType === 'd' && (
                <tr className="border-b border-slate-700 text-slate-300">
                  <th className="px-2 py-2">D</th>
                  <th className="px-2 py-2">Clock</th>
                  <th className="px-2 py-2">Next Q</th>
                </tr>
              )}
              {flipFlopType === 't' && (
                <tr className="border-b border-slate-700 text-slate-300">
                  <th className="px-2 py-2">T</th>
                  <th className="px-2 py-2">Clock</th>
                  <th className="px-2 py-2">Next Q</th>
                </tr>
              )}
            </thead>
            <tbody>
              {showSr && (
                <>
                  <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">0</td><td className="px-2 py-2">0</td><td className="px-2 py-2">Hold</td></tr>
                  <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">1</td><td className="px-2 py-2">0</td><td className="px-2 py-2 text-emerald-300">1</td></tr>
                  <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">0</td><td className="px-2 py-2">1</td><td className="px-2 py-2 text-cyan-300">0</td></tr>
                  <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">1</td><td className="px-2 py-2">1</td><td className="px-2 py-2 text-rose-300">Invalid</td></tr>
                </>
              )}
              {flipFlopType === 'd' && (
                <>
                  <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">0</td><td className="px-2 py-2">Pulse</td><td className="px-2 py-2 text-cyan-300">0</td></tr>
                  <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">1</td><td className="px-2 py-2">Pulse</td><td className="px-2 py-2 text-emerald-300">1</td></tr>
                  <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">x</td><td className="px-2 py-2">No pulse</td><td className="px-2 py-2">Hold</td></tr>
                </>
              )}
              {flipFlopType === 't' && (
                <>
                  <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">0</td><td className="px-2 py-2">Pulse</td><td className="px-2 py-2">Hold</td></tr>
                  <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">1</td><td className="px-2 py-2">Pulse</td><td className="px-2 py-2 text-amber-300">Toggle</td></tr>
                  <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">x</td><td className="px-2 py-2">No pulse</td><td className="px-2 py-2">Hold</td></tr>
                </>
              )}
            </tbody>
          </table>

          <div className="mt-3 rounded border border-slate-700/70 bg-slate-950/60 p-2 text-xs text-slate-300">
            Visual first: this module shows how a circuit remembers one bit. Q changes only when allowed by its inputs.
          </div>
        </section>
      </div>
    )
  }

  const CountersPage = () => {
    const [counterType, setCounterType] = useState('up')
    const [counterValue, setCounterValue] = useState(0)
    const [pulseCount, setPulseCount] = useState(0)
    const [clockOn, setClockOn] = useState(false)
    const [lastEvent, setLastEvent] = useState('Counter is ready. Send a clock pulse.')

    const getLimit = () => (counterType === 'decade' ? 10 : 16)

    const getNextValue = (currentValue) => {
      const limit = getLimit()
      if (counterType === 'down') {
        return (currentValue - 1 + limit) % limit
      }
      return (currentValue + 1) % limit
    }

    const flashClock = () => {
      setClockOn(true)
      setTimeout(() => setClockOn(false), 220)
    }

    const pulseClock = () => {
      flashClock()
      setPulseCount((count) => count + 1)
      setCounterValue((currentValue) => getNextValue(currentValue))
      setLastEvent(
        counterType === 'up'
          ? 'Clock pulse: counter advanced by 1.'
          : counterType === 'down'
            ? 'Clock pulse: counter moved down by 1.'
            : 'Clock pulse: decade counter stepped (0 to 9).'
      )
    }

    const burstPulse = () => {
      flashClock()
      setPulseCount((count) => count + 5)
      setCounterValue((currentValue) => {
        let next = currentValue
        for (let i = 0; i < 5; i += 1) {
          next = getNextValue(next)
        }
        return next
      })
      setLastEvent('Burst mode sent 5 clock pulses.')
    }

    const resetCounter = () => {
      setCounterValue(0)
      setPulseCount(0)
      setClockOn(false)
      setLastEvent('Counter reset to zero.')
    }

    const binaryDigits = counterValue.toString(2).padStart(4, '0').split('')

    return (
      <div className="grid h-full grid-cols-12 gap-0">
        <motion.header
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="col-span-12 bg-slate-900/60 p-2"
        >
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">Counters Lab</h1>
          <p className="mt-1 text-xs text-slate-300">
            Counters turn repeated clock pulses into numbers. Each pulse moves the stored value forward or backward.
          </p>
        </motion.header>

        <section className="col-span-3 flex flex-col gap-2">
          <div className="bg-slate-900/60 p-2">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Counter Type</h3>
            <div className="grid grid-cols-1 gap-1">
              {[
                { id: 'up', label: '4-Bit Up Counter' },
                { id: 'down', label: '4-Bit Down Counter' },
                { id: 'decade', label: 'Decade Counter (0-9)' },
              ].map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setCounterType(mode.id)
                    setCounterValue(0)
                    setPulseCount(0)
                    setLastEvent(`Switched to ${mode.label}.`)
                  }}
                  className={`rounded border px-2 py-1 text-xs font-mono font-semibold transition ${
                    counterType === mode.id
                      ? 'border-cyan-400 bg-cyan-400/20 text-cyan-300'
                      : 'border-slate-600 text-slate-400 hover:border-slate-500'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/60 p-2">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Clock Controls</h3>
            <button
              type="button"
              onClick={pulseClock}
              className="w-full rounded border border-violet-500/55 bg-violet-900/20 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-violet-200 transition hover:bg-violet-900/35"
            >
              Pulse Clock (+1 edge)
            </button>
            <button
              type="button"
              onClick={burstPulse}
              className="mt-2 w-full rounded border border-sky-500/55 bg-sky-900/20 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky-200 transition hover:bg-sky-900/35"
            >
              Burst x5 Pulses
            </button>
            <button
              type="button"
              onClick={resetCounter}
              className="mt-2 w-full rounded border border-slate-600 bg-slate-800/80 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-200 transition hover:border-slate-500"
            >
              Reset Counter
            </button>
          </div>

          <div className="bg-slate-900/60 p-2">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">State</h3>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Decimal</span>
                <span className="font-mono text-emerald-300">{counterValue}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Max Value</span>
                <span className="font-mono text-cyan-300">{getLimit() - 1}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Pulses</span>
                <span className="font-mono text-violet-300">{pulseCount}</span>
              </div>
              <div className="pt-2 text-xs text-slate-300">{lastEvent}</div>
            </div>
          </div>
        </section>

        <section className="col-span-6 bg-slate-900/55 p-2">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">
            {counterType === 'up' ? 'Up Counter Signal View' : counterType === 'down' ? 'Down Counter Signal View' : 'Decade Counter Signal View'}
          </h3>

          <svg viewBox="0 0 620 320" className="h-full w-full">
            <defs>
              <linearGradient id="counterFill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
            </defs>

            <SignalPath d="M30 85 H220" active={clockOn} color="#a78bfa" delay={0.05} />
            <rect x="220" y="40" width="210" height="240" rx="18" fill="url(#counterFill)" stroke="#38bdf8" strokeWidth="2.4" />
            <text x="325" y="95" textAnchor="middle" fill="#bae6fd" className="font-mono text-[18px]">
              {counterType === 'up' ? 'UP' : counterType === 'down' ? 'DOWN' : 'DECADE'}
            </text>
            <text x="325" y="124" textAnchor="middle" fill="#93c5fd" className="font-mono text-[13px]">COUNTER CORE</text>

            {binaryDigits.map((digit, index) => {
              const x = 250 + index * 45
              const isOn = digit === '1'
              return (
                <g key={`counter-bit-${index}`}>
                  <rect
                    x={x}
                    y="150"
                    width="36"
                    height="36"
                    rx="8"
                    fill={isOn ? '#0f766e' : '#0b1220'}
                    stroke={isOn ? '#2dd4bf' : '#334155'}
                    strokeWidth="2"
                  />
                  <text
                    x={x + 18}
                    y="173"
                    textAnchor="middle"
                    fill={isOn ? '#99f6e4' : '#64748b'}
                    className="font-mono text-[16px]"
                  >
                    {digit}
                  </text>
                </g>
              )
            })}

            <SignalPath d="M430 168 H575" active={counterValue > 0} color="#10b981" delay={0.25} />
            <text x="9" y="90" fill="#ddd6fe" className="font-mono text-[14px]">Clock</text>
            <text x="580" y="172" fill="#86efac" className="font-mono text-[14px]">Q</text>
            <text x="255" y="213" fill="#cbd5e1" className="font-mono text-[12px]">Bit3</text>
            <text x="300" y="213" fill="#cbd5e1" className="font-mono text-[12px]">Bit2</text>
            <text x="345" y="213" fill="#cbd5e1" className="font-mono text-[12px]">Bit1</text>
            <text x="390" y="213" fill="#cbd5e1" className="font-mono text-[12px]">Bit0</text>
          </svg>
        </section>

        <section className="col-span-3 bg-slate-900/55 p-2">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">Counter Steps</h3>
          <div className="rounded border border-slate-700/70 bg-slate-950/60 p-2">
            <p className="text-xs text-slate-300">
              Each clock pulse shifts the counter to its next state. Binary bits change in a pattern that represents numbers.
            </p>
          </div>

          <table className="mt-2 w-full border-collapse text-left font-mono text-sm">
            <thead>
              <tr className="border-b border-slate-700 text-slate-300">
                <th className="px-2 py-2">Decimal</th>
                <th className="px-2 py-2">Binary</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: counterType === 'decade' ? 10 : 16 }, (_, value) => (
                <tr
                  key={`count-row-${value}`}
                  className={`border-b border-slate-800/80 ${
                    counterValue === value ? 'bg-slate-800/50 text-slate-100' : 'text-slate-400'
                  }`}
                >
                  <td className="px-2 py-1">{value}</td>
                  <td className="px-2 py-1 text-emerald-300">{value.toString(2).padStart(4, '0')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    )
  }

  const AluPage = () => {
    const [inputA, setInputA] = useState(6)
    const [inputB, setInputB] = useState(3)
    const [operation, setOperation] = useState('add')
    const [cycleCount, setCycleCount] = useState(0)
    const [lastEvent, setLastEvent] = useState('ALU is ready. Choose an operation and execute.')

    const to4Bit = (value) => (value & 15).toString(2).padStart(4, '0')

    const computeAlu = (a, b, op) => {
      let result = 0
      let carry = 0
      let overflow = 0
      let detail = ''

      switch (op) {
        case 'add': {
          const raw = a + b
          result = raw & 15
          carry = raw > 15 ? 1 : 0
          overflow = (((a ^ result) & (b ^ result) & 8) !== 0) ? 1 : 0
          detail = 'Adder path combines A and B.'
          break
        }
        case 'sub': {
          const raw = a - b
          result = (raw + 16) & 15
          carry = a >= b ? 1 : 0
          overflow = (((a ^ b) & (a ^ result) & 8) !== 0) ? 1 : 0
          detail = 'Subtractor path computes A - B.'
          break
        }
        case 'and':
          result = a & b
          detail = 'Bitwise AND keeps only matching ON bits.'
          break
        case 'or':
          result = a | b
          detail = 'Bitwise OR keeps bits that are ON in either input.'
          break
        case 'xor':
          result = a ^ b
          detail = 'Bitwise XOR keeps bits that are different.'
          break
        case 'not':
          result = (~a) & 15
          detail = 'Bitwise NOT flips each bit of A.'
          break
        case 'shl':
          carry = (a >> 3) & 1
          result = (a << 1) & 15
          detail = 'Shift-left moves bits up and inserts 0.'
          break
        case 'shr':
          carry = a & 1
          result = (a >> 1) & 15
          detail = 'Shift-right moves bits down and inserts 0.'
          break
        default:
          result = 0
          detail = 'No operation selected.'
      }

      const zero = result === 0 ? 1 : 0
      const negative = (result & 8) !== 0 ? 1 : 0
      return { result, carry, overflow, zero, negative, detail }
    }

    const alu = computeAlu(inputA, inputB, operation)

    const runCycle = () => {
      setCycleCount((count) => count + 1)
      setLastEvent(`Cycle ${cycleCount + 1}: ${operation.toUpperCase()} executed, result=${alu.result}.`)
    }

    const operations = [
      { id: 'add', label: 'ADD' },
      { id: 'sub', label: 'SUB' },
      { id: 'and', label: 'AND' },
      { id: 'or', label: 'OR' },
      { id: 'xor', label: 'XOR' },
      { id: 'not', label: 'NOT A' },
      { id: 'shl', label: 'SHL A' },
      { id: 'shr', label: 'SHR A' },
    ]

    return (
      <div className="grid h-full grid-cols-12 gap-0">
        <motion.header
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="col-span-12 bg-slate-900/60 p-2"
        >
          <h1 className="text-2xl font-semibold tracking-tight text-slate-100">ALU Lab</h1>
          <p className="mt-1 text-xs text-slate-300">
            The ALU is the CPU's mini calculator. It performs math and logic based on an operation code.
          </p>
        </motion.header>

        <section className="col-span-3 flex flex-col gap-2">
          <div className="bg-slate-900/60 p-2">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Operation</h3>
            <div className="grid grid-cols-2 gap-1">
              {operations.map((op) => (
                <button
                  key={op.id}
                  type="button"
                  onClick={() => setOperation(op.id)}
                  className={`rounded border px-2 py-1 text-xs font-mono font-semibold transition ${
                    operation === op.id
                      ? 'border-cyan-400 bg-cyan-400/20 text-cyan-300'
                      : 'border-slate-600 text-slate-400 hover:border-slate-500'
                  }`}
                >
                  {op.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900/60 p-2">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Inputs</h3>
            <div className="text-xs text-slate-300">A: {inputA}</div>
            <input type="range" min="0" max="15" value={inputA} onChange={(event) => setInputA(Number(event.target.value))} />
            <div className="mt-2 text-xs text-slate-300">B: {inputB}</div>
            <input type="range" min="0" max="15" value={inputB} onChange={(event) => setInputB(Number(event.target.value))} />

            <button
              type="button"
              onClick={runCycle}
              className="mt-2 w-full rounded border border-violet-500/55 bg-violet-900/20 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-violet-200 transition hover:bg-violet-900/35"
            >
              Execute Cycle
            </button>
          </div>

          <div className="bg-slate-900/60 p-2 text-sm">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">Output</h3>
            <div className="flex justify-between"><span className="text-slate-400">Decimal</span><span className="font-mono text-emerald-300">{alu.result}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Binary</span><span className="font-mono text-cyan-300">{to4Bit(alu.result)}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Cycles</span><span className="font-mono text-violet-300">{cycleCount}</span></div>
            <div className="pt-2 text-xs text-slate-300">{lastEvent}</div>
          </div>
        </section>

        <section className="col-span-6 bg-slate-900/55 p-2">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">ALU Signal View</h3>
          <svg viewBox="0 0 620 320" className="h-full w-full">
            <defs>
              <linearGradient id="aluFill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>
            </defs>

            <SignalPath d="M30 90 H220" active={inputA > 0} color="#22d3ee" delay={0.08} />
            <SignalPath d="M30 230 H220" active={operation !== 'not' && inputB > 0} color="#38bdf8" delay={0.18} />
            <rect x="220" y="40" width="200" height="240" rx="20" fill="url(#aluFill)" stroke="#67e8f9" strokeWidth="2.4" />
            <text x="320" y="92" textAnchor="middle" fill="#a5f3fc" className="font-mono text-[22px]">ALU</text>
            <text x="320" y="125" textAnchor="middle" fill="#93c5fd" className="font-mono text-[13px]">{operation.toUpperCase()}</text>
            <SignalPath d="M420 160 H575" active={true} color="#10b981" delay={0.28} />

            {to4Bit(alu.result).split('').map((digit, index) => {
              const x = 248 + index * 42
              const isOn = digit === '1'
              return (
                <g key={`alu-bit-${index}`}>
                  <rect x={x} y="170" width="34" height="34" rx="7" fill={isOn ? '#14532d' : '#0b1220'} stroke={isOn ? '#34d399' : '#334155'} strokeWidth="2" />
                  <text x={x + 17} y="192" textAnchor="middle" fill={isOn ? '#86efac' : '#64748b'} className="font-mono text-[15px]">{digit}</text>
                </g>
              )
            })}

            <text x="10" y="94" fill="#67e8f9" className="font-mono text-[14px]">A={inputA}</text>
            <text x="10" y="234" fill="#7dd3fc" className="font-mono text-[14px]">B={operation === 'not' ? 'ignored' : inputB}</text>
            <text x="580" y="164" fill="#86efac" className="font-mono text-[14px]">OUT</text>
          </svg>
          <p className="mt-1 text-xs text-slate-300">{alu.detail}</p>
        </section>

        <section className="col-span-3 bg-slate-900/55 p-2">
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">CPU Flags</h3>
          <table className="w-full border-collapse text-left font-mono text-sm">
            <thead>
              <tr className="border-b border-slate-700 text-slate-300">
                <th className="px-2 py-2">Flag</th>
                <th className="px-2 py-2">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">Carry</td><td className="px-2 py-2 text-amber-300">{alu.carry}</td></tr>
              <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">Overflow</td><td className="px-2 py-2 text-rose-300">{alu.overflow}</td></tr>
              <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">Zero</td><td className="px-2 py-2 text-cyan-300">{alu.zero}</td></tr>
              <tr className="border-b border-slate-800/80 text-slate-100"><td className="px-2 py-2">Negative</td><td className="px-2 py-2 text-violet-300">{alu.negative}</td></tr>
            </tbody>
          </table>

          <div className="mt-3 rounded border border-slate-700/70 bg-slate-950/60 p-2 text-xs text-slate-300">
            Beginner tip: flags are quick summaries that help the CPU decide what to do next.
          </div>
        </section>
      </div>
    )
  }

  const ComingSoonPage = ({ moduleKey }) => {
    const module = comingSoonModules[moduleKey]
    const accentStyles = {
      cyan: {
        border: 'border-cyan-500/25',
        glow: 'shadow-[0_0_45px_rgba(34,211,238,0.15)]',
        text: 'text-cyan-300',
        bar: 'bg-cyan-400',
      },
      emerald: {
        border: 'border-emerald-500/25',
        glow: 'shadow-[0_0_45px_rgba(52,211,153,0.16)]',
        text: 'text-emerald-300',
        bar: 'bg-emerald-400',
      },
      amber: {
        border: 'border-amber-500/30',
        glow: 'shadow-[0_0_45px_rgba(251,191,36,0.16)]',
        text: 'text-amber-300',
        bar: 'bg-amber-400',
      },
    }
    const accent = accentStyles[module.accent]

    return (
      <div className="h-full overflow-auto bg-slate-900/35 p-6">
        <div className={`mx-auto w-full max-w-5xl rounded-2xl border bg-slate-900/70 p-6 ${accent.border} ${accent.glow}`}>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className={`text-xs uppercase tracking-[0.24em] ${accent.text}`}>Module In Progress</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-100">{module.title}</h2>
              <p className="mt-3 max-w-2xl text-sm text-slate-300">{module.blurb}</p>
            </div>
            <div className="rounded-xl border border-slate-700/70 bg-slate-950/65 px-4 py-3 text-right">
              <p className="text-[11px] uppercase tracking-[0.16em] text-slate-400">Release Window</p>
              <p className={`mt-1 text-xl font-semibold ${accent.text}`}>{module.eta}</p>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-slate-700/70 bg-slate-950/65 p-4">
            <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.14em] text-slate-400">
              <span>Build Progress</span>
              <span>{module.progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${module.progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`h-full rounded-full ${accent.bar}`}
              />
            </div>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <section className="rounded-xl border border-slate-700/70 bg-slate-950/60 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Planned Lessons</h3>
              <div className="mt-3 space-y-2">
                {module.lessons.map((lesson, index) => (
                  <div key={lesson} className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2">
                    <span className={`text-xs font-mono ${accent.text}`}>0{index + 1}</span>
                    <span className="text-sm text-slate-200">{lesson}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-xl border border-slate-700/70 bg-slate-950/60 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300">Build Milestones</h3>
              <div className="mt-3 space-y-2">
                {module.milestones.map((item) => (
                  <div key={item.name} className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2">
                    <span className="text-sm text-slate-200">{item.name}</span>
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] ${
                        item.status === 'done'
                          ? 'border border-emerald-500/40 bg-emerald-900/35 text-emerald-300'
                          : item.status === 'active'
                            ? `border ${accent.border} bg-slate-800/90 ${accent.text}`
                            : 'border border-slate-600 bg-slate-800/80 text-slate-300'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCurrentPage('gates')}
              className="rounded-lg border border-slate-600 bg-slate-800/70 px-4 py-2 text-xs uppercase tracking-[0.14em] text-slate-200 transition hover:border-cyan-400 hover:text-cyan-200"
            >
              Open Logic Gates
            </button>
            <button
              type="button"
              onClick={() => setCurrentPage('adders')}
              className="rounded-lg border border-slate-600 bg-slate-800/70 px-4 py-2 text-xs uppercase tracking-[0.14em] text-slate-200 transition hover:border-emerald-400 hover:text-emerald-200"
            >
              Open Adders
            </button>
            <p className="ml-auto self-center text-xs uppercase tracking-[0.14em] text-slate-500">More hands-on labs arriving soon</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <main className="h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden">
      <div className="grid h-full w-full grid-cols-12 gap-0">
        {/* Sidebar Toggle Button */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="fixed top-4 left-4 z-50 bg-slate-800/80 border border-slate-700/50 rounded-lg p-2 text-slate-300 hover:bg-slate-700/60 transition"
          style={{ marginLeft: isSidebarOpen ? '16.67%' : '0%' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isSidebarOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            )}
          </svg>
        </button>

        {/* Sidebar */}
        {isSidebarOpen && (
          <aside className="col-span-2 bg-slate-800/40 p-3 border-r border-slate-700/50 transition-all duration-300">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">Learning Path</h2>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="text-slate-400 hover:text-slate-200 transition"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="space-y-2">
              <button 
                onClick={() => setCurrentPage('gates')}
                className={`w-full text-left px-2 py-1 text-xs rounded transition ${
                  currentPage === 'gates' 
                    ? 'text-slate-300 bg-slate-700/30' 
                    : 'text-slate-400 hover:bg-slate-700/30'
                }`}
              >
                🚦 Logic Gates
              </button>
              <button 
                onClick={() => setCurrentPage('adders')}
                className={`w-full text-left px-2 py-1 text-xs rounded transition ${
                  currentPage === 'adders' 
                    ? 'text-slate-300 bg-slate-700/30' 
                    : 'text-slate-400 hover:bg-slate-700/30'
                }`}
              >
                ➕ Adders
              </button>
              <button 
                onClick={() => setCurrentPage('flipflops')}
                className={`w-full text-left px-2 py-1 text-xs rounded transition ${
                  currentPage === 'flipflops' 
                    ? 'text-slate-300 bg-slate-700/30' 
                    : 'text-slate-400 hover:bg-slate-700/30'
                }`}
              >
                🔄 Flip-Flops
              </button>
              <button 
                onClick={() => setCurrentPage('counters')}
                className={`w-full text-left px-2 py-1 text-xs rounded transition ${
                  currentPage === 'counters' 
                    ? 'text-slate-300 bg-slate-700/30' 
                    : 'text-slate-400 hover:bg-slate-700/30'
                }`}
              >
                📊 Counters
              </button>
              <button 
                onClick={() => setCurrentPage('alu')}
                className={`w-full text-left px-2 py-1 text-xs rounded transition ${
                  currentPage === 'alu' 
                    ? 'text-slate-300 bg-slate-700/30' 
                    : 'text-slate-400 hover:bg-slate-700/30'
                }`}
              >
                🧮 ALU
              </button>
            </nav>
            
            <div className="mt-6 pt-4 border-t border-slate-700/50">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-300 mb-2">Resources</h3>
              <ul className="space-y-1 text-xs text-slate-400">
                <li className="truncate">📚 Truth Tables</li>
                <li className="truncate">🎯 Tutorials</li>
                <li className="truncate">💡 Examples</li>
              </ul>
            </div>
          </aside>
        )}

        {/* Main Content */}
        <div className={isSidebarOpen ? "col-span-10" : "col-span-12"}>
          {currentPage === 'gates' && <LogicGatesPage />}
          {currentPage === 'adders' && <AddersPage />}
          {currentPage === 'flipflops' && <FlipFlopsPage />}
          {currentPage === 'counters' && <CountersPage />}
          {currentPage === 'alu' && <AluPage />}
        </div>
      </div>
    </main>
  )
}

export default App
