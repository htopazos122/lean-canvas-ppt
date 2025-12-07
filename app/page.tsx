'use client'

import { useState } from 'react'

interface LeanCanvasData {
  problem: string
  solution: string
  uniqueValueProposition: string
  unfairAdvantage: string
  customerSegments: string
  keyMetrics: string
  channels: string
  costStructure: string
  revenueStreams: string
}

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [canvasData, setCanvasData] = useState<LeanCanvasData>({
    problem: '',
    solution: '',
    uniqueValueProposition: '',
    unfairAdvantage: '',
    customerSegments: '',
    keyMetrics: '',
    channels: '',
    costStructure: '',
    revenueStreams: '',
  })

  const handleChange = (field: keyof LeanCanvasData, value: string) => {
    setCanvasData(prev => ({ ...prev, [field]: value }))
  }

  const generatePPT = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/generate-ppt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(canvasData),
      })

      if (!response.ok) {
        throw new Error('Failed to generate PowerPoint')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'lean-canvas.pptx'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Error generating PowerPoint:', error)
      alert('PowerPointの生成に失敗しました')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Lean Canvas</h1>

      <div className="lean-canvas">
        {/* 1行目 */}
        <div className="canvas-box canvas-problem">
          <label>課題</label>
          <textarea
            value={canvasData.problem}
            onChange={(e) => handleChange('problem', e.target.value)}
            placeholder="顧客が抱える上位3つの課題"
          />
        </div>

        <div className="canvas-box canvas-solution">
          <label>ソリューション</label>
          <textarea
            value={canvasData.solution}
            onChange={(e) => handleChange('solution', e.target.value)}
            placeholder="各課題に対する解決策"
          />
        </div>

        <div className="canvas-box canvas-uvp">
          <label>独自の価値提案</label>
          <textarea
            value={canvasData.uniqueValueProposition}
            onChange={(e) => handleChange('uniqueValueProposition', e.target.value)}
            placeholder="なぜあなたが違うのか"
          />
        </div>

        <div className="canvas-box canvas-advantage">
          <label>圧倒的な優位性</label>
          <textarea
            value={canvasData.unfairAdvantage}
            onChange={(e) => handleChange('unfairAdvantage', e.target.value)}
            placeholder="簡単にコピーできないもの"
          />
        </div>

        <div className="canvas-box canvas-segments">
          <label>顧客セグメント</label>
          <textarea
            value={canvasData.customerSegments}
            onChange={(e) => handleChange('customerSegments', e.target.value)}
            placeholder="ターゲット顧客"
          />
        </div>

        {/* 2行目 */}
        <div className="canvas-box canvas-metrics">
          <label>主要指標</label>
          <textarea
            value={canvasData.keyMetrics}
            onChange={(e) => handleChange('keyMetrics', e.target.value)}
            placeholder="追跡する主要な活動"
          />
        </div>

        <div className="canvas-box canvas-channels">
          <label>チャネル</label>
          <textarea
            value={canvasData.channels}
            onChange={(e) => handleChange('channels', e.target.value)}
            placeholder="顧客への道筋"
          />
        </div>

        {/* 3行目 */}
        <div className="canvas-box canvas-cost">
          <label>コスト構造</label>
          <textarea
            value={canvasData.costStructure}
            onChange={(e) => handleChange('costStructure', e.target.value)}
            placeholder="顧客獲得コスト、運営コストなど"
          />
        </div>

        <div className="canvas-box canvas-revenue">
          <label>収益の流れ</label>
          <textarea
            value={canvasData.revenueStreams}
            onChange={(e) => handleChange('revenueStreams', e.target.value)}
            placeholder="収益モデル"
          />
        </div>
      </div>

      <button className="generate-btn" onClick={generatePPT} disabled={loading}>
        {loading ? 'PowerPoint生成中...' : 'PowerPointを生成'}
      </button>
    </div>
  )
}
