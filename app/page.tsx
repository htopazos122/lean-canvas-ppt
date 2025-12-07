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
      <h1>Lean Canvas to PowerPoint</h1>

      <div className="card">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="problem">課題 (Problem)</label>
            <textarea
              id="problem"
              rows={4}
              value={canvasData.problem}
              onChange={(e) => handleChange('problem', e.target.value)}
              placeholder="顧客が抱える上位3つの課題を記載"
            />
          </div>

          <div className="form-group">
            <label htmlFor="customerSegments">顧客セグメント (Customer Segments)</label>
            <textarea
              id="customerSegments"
              rows={4}
              value={canvasData.customerSegments}
              onChange={(e) => handleChange('customerSegments', e.target.value)}
              placeholder="ターゲット顧客を記載"
            />
          </div>

          <div className="form-group">
            <label htmlFor="uniqueValueProposition">独自の価値提案 (Unique Value Proposition)</label>
            <textarea
              id="uniqueValueProposition"
              rows={4}
              value={canvasData.uniqueValueProposition}
              onChange={(e) => handleChange('uniqueValueProposition', e.target.value)}
              placeholder="なぜあなたが違うのか、注目に値するのか"
            />
          </div>

          <div className="form-group">
            <label htmlFor="solution">ソリューション (Solution)</label>
            <textarea
              id="solution"
              rows={4}
              value={canvasData.solution}
              onChange={(e) => handleChange('solution', e.target.value)}
              placeholder="各課題に対する上位3つの特徴"
            />
          </div>

          <div className="form-group">
            <label htmlFor="channels">チャネル (Channels)</label>
            <textarea
              id="channels"
              rows={4}
              value={canvasData.channels}
              onChange={(e) => handleChange('channels', e.target.value)}
              placeholder="顧客への道筋"
            />
          </div>

          <div className="form-group">
            <label htmlFor="revenueStreams">収益の流れ (Revenue Streams)</label>
            <textarea
              id="revenueStreams"
              rows={4}
              value={canvasData.revenueStreams}
              onChange={(e) => handleChange('revenueStreams', e.target.value)}
              placeholder="収益モデル、ライフタイムバリュー、収益、粗利益"
            />
          </div>

          <div className="form-group">
            <label htmlFor="costStructure">コスト構造 (Cost Structure)</label>
            <textarea
              id="costStructure"
              rows={4}
              value={canvasData.costStructure}
              onChange={(e) => handleChange('costStructure', e.target.value)}
              placeholder="顧客獲得コスト、流通コスト、ホスティング、人件費など"
            />
          </div>

          <div className="form-group">
            <label htmlFor="keyMetrics">主要指標 (Key Metrics)</label>
            <textarea
              id="keyMetrics"
              rows={4}
              value={canvasData.keyMetrics}
              onChange={(e) => handleChange('keyMetrics', e.target.value)}
              placeholder="追跡する主要な活動"
            />
          </div>

          <div className="form-group">
            <label htmlFor="unfairAdvantage">圧倒的な優位性 (Unfair Advantage)</label>
            <textarea
              id="unfairAdvantage"
              rows={4}
              value={canvasData.unfairAdvantage}
              onChange={(e) => handleChange('unfairAdvantage', e.target.value)}
              placeholder="簡単にコピーや購入できないもの"
            />
          </div>
        </div>

        <button onClick={generatePPT} disabled={loading}>
          {loading ? 'PowerPoint生成中...' : 'PowerPointを生成'}
        </button>
      </div>
    </div>
  )
}
