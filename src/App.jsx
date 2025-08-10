import React, { useState, useEffect } from 'react'
import { Button, Card, Typography, Space, Progress } from 'antd'
import { SmileOutlined, PlayCircleOutlined, BookOutlined, CheckCircleOutlined } from '@ant-design/icons'

const { Title, Paragraph } = Typography

export default function App() {
  const [progress, setProgress] = useState(0)
  const [flashcards, setFlashcards] = useState([])
  const [currentCard, setCurrentCard] = useState(0)
  const [quizQuestions, setQuizQuestions] = useState([])

  // Fetch data from backend
  useEffect(() => {
    fetch('http://localhost:8000/progress')
      .then(res => res.json())
      .then(data => setProgress(data.progress))

    fetch('http://localhost:8000/flashcards')
      .then(res => res.json())
      .then(data => setFlashcards(data))

    fetch('http://localhost:8000/quiz')
      .then(res => res.json())
      .then(data => setQuizQuestions(data))
  }, [])

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % flashcards.length)
  }

  const updateProgress = (newProgress) => {
    setProgress(newProgress)
    fetch('http://localhost:8000/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ progress: newProgress })
    })
  }

  const styles = {
    page: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px',
    },
    card: {
      borderRadius: '20px',
      padding: '30px',
      maxWidth: '600px',
      width: '100%',
      textAlign: 'center',
      boxShadow: '0 6px 20px rgba(0,0,0,0.15)',
      backgroundColor: '#fffbea',
    },
    flashcard: {
      margin: '20px 0',
      padding: '30px',
      borderRadius: '15px',
      color: '#fff',
      fontSize: '1.5rem',
      fontWeight: 'bold',
      boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
      transition: 'all 0.3s ease-in-out',
    },
    meaning: {
      fontSize: '1rem',
      marginTop: '10px',
      fontWeight: 'normal',
    }
  }

  return (
    <div style={styles.page}>
      <Card style={styles.card}>
        <Title level={1} style={{ color: '#ff6f61' }}>Welcome to Kido! 🎉</Title>
        <Paragraph>Learn English with games, colors, and fun!</Paragraph>

        {/* Progress */}
        <Paragraph>Your Daily Progress:</Paragraph>
        <Progress percent={progress} strokeColor="#ff6f61" trailColor="#ffe3dd" />

        {/* Flashcards */}
        {flashcards.length > 0 && (
          <div
            style={{
              ...styles.flashcard,
              backgroundColor: flashcards[currentCard].color,
            }}
            onClick={nextCard}
          >
            {flashcards[currentCard].word}
            <div style={styles.meaning}>
              {flashcards[currentCard].meaning}
            </div>
          </div>
        )}

        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <Button type="primary" icon={<PlayCircleOutlined />} onClick={() => alert('Start Learning!')}>
            Start Learning
          </Button>

          <Button icon={<BookOutlined />} onClick={nextCard}>
            Next Flashcard
          </Button>

          <Button
            icon={<CheckCircleOutlined />}
            style={{ backgroundColor: '#f2c94c', color: '#333' }}
            onClick={() => updateProgress(Math.min(100, progress + 10))}
          >
            Take a Quiz ({quizQuestions.length} Questions)
          </Button>
        </Space>
      </Card>
    </div>
  )
}
