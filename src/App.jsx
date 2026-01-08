import { useEffect, useState } from 'react'
import './App.css'
import Card from './components/Card'

const CARD_IMAGES = [
  { src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/132.png', name: 'Ditto' },
  { src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/133.png', name: 'Eevee' },
  { src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/134.png', name: 'Vaporeon' },
  { src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/135.png', name: 'Jolteon' },
  { src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/136.png', name: 'Flareon' },
  { src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/137.png', name: 'Polygon' },
  { src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/129.png', name: 'Magikarp' },
  { src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/130.png', name: 'Gyarados' },
  { src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/312.png', name: 'Minun' },
  { src: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/home/311.png', name: 'Plusle' },
]

function App() {
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [gameStarted, setGameStarted] = useState(false)
  const [pressed, setPressed] = useState([])

  const handleScoreClick = (cardName) => {
    setScore(score + 1);
    if (pressed.includes(cardName))
    {
      if (score > bestScore) {
        setBestScore(score)
        setScore(0)
      }
      setGameStarted(false)
      setPressed([]);
    }
    else
      setPressed([...pressed, cardName]);
    handleShuffleCards();
  }

  const handleShuffleCards = () => {
    CARD_IMAGES.sort(() => Math.random() - 0.5);
  }

  useEffect(() => {
    setScore(0);
    handleShuffleCards();
  }, [])

  const handleStartGame = () => {
    setGameStarted(true)
    setPressed([]);
  }

  const handleEndGame = () => {
    setGameStarted(false)
    setPressed([]);
    if (score > bestScore) {
      setBestScore(score)
      setScore(0)
    }
  }

  return (
    <>
        <div className='initialPage' hidden={gameStarted}>
          <h1>Memory Card Game</h1>
          <p>Welcome to the Memory Card Game!</p>
          <div className="scoreboard">
            <p>Best Score: {bestScore}</p>
            <button onClick={handleStartGame}>Start Game!</button>
          </div>
        </div>
        <div className='gamePage' hidden={!gameStarted}>
          <div className="infos">
            <h1>Game In Progress</h1>
            <div className="score">
              <p>Score: {score}</p>
              <button onClick={handleEndGame}>End Game</button>
            </div>
          </div>
          <div className='card-container'>
            {CARD_IMAGES.map((card) => (
              <div key={card.name}>
                <Card
                  name={card.name}
                  image={card.src}
                  handleClick={() => handleScoreClick(card.name)} 
                />
              </div>
            ))}
          </div>
        </div>
    </>
  )
}

export default App
