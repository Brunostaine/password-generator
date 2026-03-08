"use client"

import { useState } from "react"


export default function Home() {
  const [length, setLength] = useState(12)
  const [includeUpper, setIncludeUpper] = useState(true)
  const [includeLower, setIncludeLower] = useState(true)
  const [includeNumbers, setIncludeNumbers] = useState(true)
  const [includeSymbols, setIncludeSymbols] = useState(false)
  const [password, setPassword] = useState("")
  const [copied, setCopied] = useState(false)

  const generatePassword = () => {
    let chars = ""
    if (includeUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if (includeLower) chars += "abcdefghijklmnopqrstuvwxyz"
    if (includeNumbers) chars += "0123456789"
    if (includeSymbols) chars += "!@#$%^&*()_+"

    if (!chars) return

    let newPassword = ""
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length)
      newPassword += chars[randomIndex]
    }

    setPassword(newPassword)
    setCopied(false)
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(password)
    setCopied(true)
  }

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">
          Gerador de Senha
        </h1>

        <div className="mb-4">
          <label className="block mb-2 font-medium">
            Tamanho: {length}
          </label>
          <input
            type="range"
            min="4"
            max="32"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="space-y-2 mb-6">
          <Checkbox label="Letras Maiúsculas" checked={includeUpper} onChange={setIncludeUpper} />
          <Checkbox label="Letras Minúsculas" checked={includeLower} onChange={setIncludeLower} />
          <Checkbox label="Números" checked={includeNumbers} onChange={setIncludeNumbers} />
          <Checkbox label="Símbolos" checked={includeSymbols} onChange={setIncludeSymbols} />
        </div>

        <button
          onClick={generatePassword}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Gerar Senha
        </button>

        {password && (
          <div className="mt-6">
            <div className="bg-gray-200 p-3 rounded-lg break-all text-center font-mono">
              {password}
            </div>
            <button
              onClick={copyToClipboard}
              className="mt-3 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              {copied ? "Copiado!" : "Copiar"}
            </button>
          </div>
        )}
      </div>
    </main>
  )
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (value: boolean) => void
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      {label}
    </label>
  )
}