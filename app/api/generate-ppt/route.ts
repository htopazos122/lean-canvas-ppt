import { NextRequest, NextResponse } from 'next/server'
import PptxGenJS from 'pptxgenjs'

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

export async function POST(request: NextRequest) {
  try {
    const data: LeanCanvasData = await request.json()

    const pptx = new PptxGenJS()

    // タイトルスライド
    const titleSlide = pptx.addSlide()
    titleSlide.background = { color: '667EEA' }
    titleSlide.addText('Lean Canvas', {
      x: 0.5,
      y: 2.0,
      w: 9,
      h: 1.5,
      fontSize: 60,
      bold: true,
      color: 'FFFFFF',
      align: 'center',
    })
    titleSlide.addText('ビジネスモデルの全体像', {
      x: 0.5,
      y: 3.5,
      w: 9,
      h: 0.5,
      fontSize: 24,
      color: 'FFFFFF',
      align: 'center',
    })

    // Lean Canvasの9要素を1スライドにまとめる
    const canvasSlide = pptx.addSlide()
    canvasSlide.background = { color: 'F7FAFC' }

    // タイトル
    canvasSlide.addText('Lean Canvas', {
      x: 0.5,
      y: 0.3,
      w: 9,
      h: 0.5,
      fontSize: 28,
      bold: true,
      color: '2D3748',
      align: 'center',
    })

    // グリッドレイアウト（3x3）
    const boxes = [
      { title: '課題', content: data.problem, x: 0.5, y: 1.0 },
      { title: 'ソリューション', content: data.solution, x: 3.5, y: 1.0 },
      { title: '独自の価値提案', content: data.uniqueValueProposition, x: 6.5, y: 1.0 },
      { title: '圧倒的な優位性', content: data.unfairAdvantage, x: 0.5, y: 3.2 },
      { title: '顧客セグメント', content: data.customerSegments, x: 3.5, y: 3.2 },
      { title: 'チャネル', content: data.channels, x: 6.5, y: 3.2 },
      { title: 'コスト構造', content: data.costStructure, x: 0.5, y: 5.4 },
      { title: '主要指標', content: data.keyMetrics, x: 3.5, y: 5.4 },
      { title: '収益の流れ', content: data.revenueStreams, x: 6.5, y: 5.4 },
    ]

    boxes.forEach((box) => {
      // ボックスの背景
      canvasSlide.addShape(pptx.ShapeType.rect, {
        x: box.x,
        y: box.y,
        w: 2.8,
        h: 2.0,
        fill: { color: 'FFFFFF' },
        line: { color: 'E2E8F0', width: 2 },
      })

      // タイトル
      canvasSlide.addText(box.title, {
        x: box.x,
        y: box.y + 0.1,
        w: 2.8,
        h: 0.4,
        fontSize: 14,
        bold: true,
        color: '667EEA',
        align: 'center',
      })

      // 内容
      canvasSlide.addText(box.content || '（未入力）', {
        x: box.x + 0.1,
        y: box.y + 0.6,
        w: 2.6,
        h: 1.3,
        fontSize: 10,
        color: '2D3748',
        valign: 'top',
        wrap: true,
      })
    })

    // 各要素の詳細スライドを作成
    const slides = [
      { title: '課題 (Problem)', content: data.problem, color: 'F56565' },
      { title: 'ソリューション (Solution)', content: data.solution, color: '48BB78' },
      { title: '独自の価値提案 (UVP)', content: data.uniqueValueProposition, color: '667EEA' },
      { title: '圧倒的な優位性', content: data.unfairAdvantage, color: 'ED8936' },
      { title: '顧客セグメント', content: data.customerSegments, color: '4299E1' },
      { title: 'チャネル', content: data.channels, color: '9F7AEA' },
      { title: 'コスト構造', content: data.costStructure, color: 'ECC94B' },
      { title: '主要指標', content: data.keyMetrics, color: '38B2AC' },
      { title: '収益の流れ', content: data.revenueStreams, color: 'F687B3' },
    ]

    slides.forEach((slideData) => {
      const slide = pptx.addSlide()
      slide.background = { color: 'F7FAFC' }

      // タイトル背景
      slide.addShape(pptx.ShapeType.rect, {
        x: 0,
        y: 0,
        w: 10,
        h: 1.2,
        fill: { color: slideData.color },
      })

      // タイトル
      slide.addText(slideData.title, {
        x: 0.5,
        y: 0.3,
        w: 9,
        h: 0.6,
        fontSize: 36,
        bold: true,
        color: 'FFFFFF',
      })

      // 内容
      slide.addText(slideData.content || '（未入力）', {
        x: 0.5,
        y: 1.8,
        w: 9,
        h: 4.5,
        fontSize: 18,
        color: '2D3748',
        valign: 'top',
        wrap: true,
      })
    })

    // PowerPointファイルを生成
    const pptxBuffer = await pptx.write({ outputType: 'arraybuffer' })

    return new NextResponse(pptxBuffer as ArrayBuffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'Content-Disposition': 'attachment; filename=lean-canvas.pptx',
      },
    })
  } catch (error) {
    console.error('Error generating PowerPoint:', error)
    return NextResponse.json(
      { error: 'Failed to generate PowerPoint' },
      { status: 500 }
    )
  }
}
