import { useState, useEffect, useRef } from 'react'
import {
  Upload,
  ShieldCheck,
  Cpu,
  Zap,
  Layers,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Info,
  ChevronRight,
  Loader2,
  FileImage,
  Database,
} from 'lucide-react'

type MintStep = 'upload' | 'scanning' | 'details' | 'confirming' | 'success'

export function Mint() {
  const [step, setStep] = useState<MintStep>('upload')
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [scanProgress, setScanProgress] = useState(0)
  const [similarity, setSimilarity] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
        startScanning()
      }
      reader.readAsDataURL(selectedFile)
    }
  }

  const startScanning = () => {
    setStep('scanning')
    setScanProgress(0)

    intervalRef.current = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          setTimeout(() => {
            setSimilarity(Math.random() * 5)
            setStep('details')
          }, 1000)
          return 100
        }
        return prev + 2
      })
    }, 50)
  }

  const handleMint = () => {
    setStep('confirming')
    setTimeout(() => {
      setStep('success')
    }, 3000)
  }

  const reset = () => {
    setStep('upload')
    setFile(null)
    setPreview(null)
    setScanProgress(0)
    setSimilarity(0)
  }

  const stepIndex =
    step === 'upload' ? 0
    : step === 'scanning' ? 1
    : step === 'details' ? 2
    : 3

  return (
    <div className="space-y-8 pb-20">
      {/* Stepper Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Mint Portal</h2>
          <p className="text-muted-foreground text-sm">
            Transform your creation into a verified digital asset.
          </p>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto py-2">
          {['Upload', 'Verify', 'Details', 'Publish'].map((s, i) => (
            <div key={s} style={{ display: 'contents' }}>
              <div
                className={`flex items-center gap-2 whitespace-nowrap ${
                  i === stepIndex ? 'text-accent' : 'text-muted-foreground'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-2xs font-bold border flex-shrink-0 ${
                    i === stepIndex
                      ? 'bg-accent-light border-accent'
                      : i < stepIndex
                        ? 'bg-green-light border-green text-green'
                        : 'border-border'
                  }`}
                >
                  {i < stepIndex ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <span className="text-2xs font-semibold">{s}</span>
              </div>
              {i < 3 && <ChevronRight className="w-3 h-3 text-border flex-shrink-0" />}
            </div>
          ))}
        </div>
      </div>

      {/* Step: Upload */}
      {step === 'upload' && (
        <div className="group relative h-96 rounded-card border-2 border-dashed border-border bg-card flex flex-col items-center justify-center p-8 transition-all hover:border-accent hover:bg-[rgba(245,246,247,0.3)] cursor-pointer overflow-hidden">
          <input
            type="file"
            className="absolute inset-0 opacity-0 cursor-pointer z-10"
            onChange={handleFileChange}
            accept="image/*,video/*"
          />
          <div className="w-20 h-20 rounded-lg bg-secondary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-accent-light transition-all">
            <Upload className="w-10 h-10 text-muted-foreground group-hover:text-accent" />
          </div>
          <h3 className="text-xl font-semibold mb-2 tracking-tight">Drag art here</h3>
          <p className="text-xs text-muted-foreground mb-8 text-center max-w-xs leading-relaxed font-semibold">
            JPG, PNG, GIF, SVG or MP4. <br />
            Max size: 100MB
          </p>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-2xs font-semibold text-muted-foreground">
              <ShieldCheck className="w-3.5 h-3.5" />
              AI auto-scan
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-2xs font-semibold text-muted-foreground">
              <Database className="w-3.5 h-3.5" />
              IPFS storage
            </div>
          </div>
        </div>
      )}

      {/* Step: Scanning */}
      {step === 'scanning' && (
        <div className="rounded-card border border-border bg-card overflow-hidden shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="aspect-square bg-secondary relative overflow-hidden">
              {preview && (
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              )}
              <div
                className="absolute left-0 right-0 h-1 bg-accent z-20"
                style={{
                  animation: 'scanBeam 1.5s linear infinite',
                  boxShadow: '0 0 20px var(--accent)',
                }}
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-8 text-center">
                <Cpu className="w-12 h-12 text-accent animate-pulse mb-4" />
                <p className="text-white font-semibold text-sm italic">GuardArt scan</p>
                <p className="text-white/60 text-2xs font-semibold mt-2">
                  Neural extraction active
                </p>
              </div>
            </div>

            <div className="p-8 flex flex-col">
              <div className="mb-auto">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-semibold tracking-tight italic">
                    Analyzing assets
                  </h3>
                  <span className="text-accent font-mono font-semibold">{scanProgress}%</span>
                </div>

                <div className="space-y-6">
                  {[
                    { label: 'Feature points', progress: Math.min(100, scanProgress * 1.5) },
                    { label: 'Cross-chain sync', progress: Math.min(100, scanProgress * 0.8) },
                    { label: 'Similarity map', progress: Math.min(100, scanProgress * 0.4) },
                  ].map((item, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-2xs font-semibold mb-2 text-muted-foreground">
                        <span>{item.label}</span>
                        <span>{Math.floor(item.progress)}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent transition-all duration-100"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 p-4 rounded-lg bg-accent-light border border-[rgba(0,104,255,0.2)] flex gap-4">
                <div className="w-10 h-10 rounded-full bg-accent-light flex flex-shrink-0 items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                </div>
                <p className="text-2xs text-muted-foreground font-semibold leading-relaxed">
                  Our AI model is currently extracting a unique "perceptual hash" to ensure your
                  work's originality across 12+ blockchains.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Step: Details */}
      {step === 'details' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <div className="rounded-card border border-border bg-card overflow-hidden shadow-sm sticky top-24">
              <div className="aspect-square">
                {preview && (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                )}
              </div>
              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-green-light flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-green" />
                    </div>
                    <span className="text-2xs font-semibold text-green tracking-tight">
                      Verified original
                    </span>
                  </div>
                  <span className="text-2xs font-mono font-semibold text-muted-foreground">
                    Sim: {similarity.toFixed(2)}%
                  </span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex items-center gap-3 text-2xs font-semibold tracking-tight text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <FileImage className="w-3 h-3" />{' '}
                    {file?.size ? (file.size / 1024 / 1024).toFixed(2) : '0'} MB
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="w-3 h-3" /> Polygon L2
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="p-8 rounded-card border border-border bg-card space-y-6">
              <h3 className="text-xl font-bold tracking-tight italic">
                Metadata configuration
              </h3>

              <div className="space-y-4">
                <div className="grid gap-2">
                  <label className="text-2xs font-semibold text-muted-foreground">
                    Artwork title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Neon Resonance #402"
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all font-semibold text-sm"
                  />
                </div>

                <div className="grid gap-2">
                  <label className="text-2xs font-semibold text-muted-foreground">
                    Description
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe the story behind your creation..."
                    className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all font-semibold text-sm resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <label className="text-2xs font-semibold text-muted-foreground">
                      Royalty fee (%)
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        placeholder="5.0"
                        className="w-full px-4 py-3 rounded-lg bg-secondary border border-border focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-all font-semibold text-sm"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 font-semibold text-muted-foreground">
                        %
                      </span>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <label className="text-2xs font-semibold text-muted-foreground">
                      Properties
                    </label>
                    <button className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-left text-muted-foreground hover:bg-muted transition-colors font-semibold text-sm">
                      Add properties +
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleMint}
                  className="flex-1 px-8 py-4 rounded-lg bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity shadow-lg flex items-center justify-center gap-2"
                  style={{ boxShadow: '0 10px 25px -5px rgba(0,104,255,0.2)' }}
                >
                  Mint asset
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={reset}
                  className="px-8 py-4 rounded-lg border border-border font-semibold hover:bg-secondary transition-colors text-xs"
                >
                  Discard
                </button>
              </div>
            </div>

            <div className="p-6 rounded-card bg-warning-light border border-[rgba(255,148,71,0.2)] flex gap-4">
              <Info className="w-6 h-6 text-warning flex-shrink-0" />
              <p className="text-2xs text-muted-foreground font-semibold leading-relaxed">
                <span className="font-bold text-warning block mb-1">Note on lazy minting</span>
                By enabling lazy minting, you won't pay for the smart contract deployment now.
                The gas cost will be covered by the buyer during the first sale.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Step: Confirming */}
      {step === 'confirming' && (
        <div className="h-96 rounded-card border border-border bg-card flex flex-col items-center justify-center p-8 text-center">
          <div className="relative mb-8">
            <Loader2 className="w-20 h-20 text-accent animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Layers className="w-8 h-8 text-[rgba(0,104,255,0.4)]" />
            </div>
          </div>
          <h3 className="text-2xl font-semibold italic tracking-tight mb-3">
            Signing protocol
          </h3>
          <p className="text-xs text-muted-foreground font-semibold max-w-sm">
            Please check your wallet extension to sign the message. Do not refresh this page.
          </p>
        </div>
      )}

      {/* Step: Success */}
      {step === 'success' && (
        <div className="rounded-card border border-border bg-card overflow-hidden shadow-card">
          <div className="bg-accent px-8 py-12 flex flex-col items-center text-center text-accent-foreground">
            <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-8 shadow-2xl">
              <CheckCircle2 className="w-12 h-12 text-accent" />
            </div>
            <h2 className="text-4xl font-semibold mb-4 tracking-tighter italic">
              Mission accomplished
            </h2>
            <p className="text-[rgba(255,255,255,0.8)] max-w-md font-semibold text-xs">
              Your artwork is now a permanent part of the blockchain. AI copyright shield is
              actively protecting your asset.
            </p>
          </div>
          <div className="p-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="text-2xs font-semibold text-muted-foreground">Tx hash</p>
                <div className="p-3 rounded-lg bg-secondary font-mono text-2xs break-all border border-border">
                  0x7b584a2656972410a8d6e7f123c5098e60971b9c...
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-2xs font-semibold text-muted-foreground">IPFS content ID</p>
                <div className="p-3 rounded-lg bg-secondary font-mono text-2xs break-all border border-border">
                  QmXoypizjW3Wkn2Zpux2XDHN22uW...
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <button className="flex-1 py-3 rounded-lg bg-primary text-primary-foreground font-semibold text-2xs hover:opacity-90 transition-opacity">
                  Explorer
                </button>
                <button className="flex-1 py-3 rounded-lg border border-border font-semibold text-2xs hover:bg-secondary transition-colors">
                  Share link
                </button>
              </div>
            </div>
            <div className="relative group rounded-card overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border-4 border-white">
              {preview && (
                <img src={preview} alt="Minted Art" className="w-full h-full object-cover" />
              )}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-accent text-2xs font-semibold shadow-lg">
                L2 verified
              </div>
            </div>
          </div>
          <div className="p-8 border-t border-border flex justify-center">
            <button
              onClick={reset}
              className="text-2xs font-semibold text-accent hover:underline flex items-center gap-2"
            >
              Mint another one <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
