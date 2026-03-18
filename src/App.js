import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import WishScreen from './components/WishScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import LeaderboardScreen from './components/LeaderboardScreen';
import { questions } from './data/questions';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  overflow: hidden;
  position: relative;

  /* 精美的二次元风格背景 */
  &::before {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background:
      radial-gradient(ellipse at 20% 20%, rgba(255, 215, 0, 0.15) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 80%, rgba(147, 51, 234, 0.1) 0%, transparent 50%),
      radial-gradient(ellipse at 50% 50%, rgba(52, 152, 219, 0.08) 0%, transparent 50%);
    pointer-events: none;
    z-index: 0;
  }

  /* 星星装饰 */
  &::after {
    content: '';
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image:
      radial-gradient(2px 2px at 20px 30px, rgba(255, 255, 255, 0.8), transparent),
      radial-gradient(2px 2px at 40px 70px, rgba(255, 255, 255, 0.6), transparent),
      radial-gradient(1px 1px at 90px 40px, rgba(255, 255, 255, 0.7), transparent),
      radial-gradient(2px 2px at 130px 80px, rgba(255, 215, 0, 0.6), transparent),
      radial-gradient(1px 1px at 160px 120px, rgba(255, 255, 255, 0.5), transparent),
      radial-gradient(2px 2px at 200px 50px, rgba(147, 51, 234, 0.7), transparent),
      radial-gradient(1px 1px at 250px 90px, rgba(255, 255, 255, 0.8), transparent),
      radial-gradient(2px 2px at 300px 140px, rgba(52, 152, 219, 0.6), transparent);
    background-size: 350px 200px;
    pointer-events: none;
    z-index: 0;
    animation: twinkle 5s ease-in-out infinite;
  }

  @keyframes twinkle {
    0%, 100% { opacity: 0.5; }
    50% { opacity: 1; }
  }
`;

const Header = styled(motion.header)`
  padding: 15px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(15px);
  border-bottom: 2px solid rgba(255, 215, 0, 0.4);
  position: relative;
  z-index: 100;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
`;

const Logo = styled.h1`
  font-size: 1.8rem;
  background: linear-gradient(135deg, #ffd700, #ff8c00, #ffd700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: 0 0 30px rgba(255, 215, 0, 0.6);
  font-weight: bold;
  letter-spacing: 3px;
`;

const NavButtons = styled.div`
  display: flex;
  gap: 20px;
`;

const NavButton = styled(motion.button)`
  padding: 10px 30px;
  border: 2px solid ${props => props.active ? 'rgba(255, 215, 0, 0.8)' : 'rgba(255, 215, 0, 0.3)'};
  border-radius: 25px;
  background: ${props => props.active ? 'rgba(255, 215, 0, 0.2)' : 'rgba(0, 0, 0, 0.3)'};
  color: ${props => props.active ? '#ffd700' : '#fff'};
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    transition: left 0.5s;
  }

  &:hover::before {
    left: 100%;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
  }
`;

const MainContent = styled(motion.main)`
  padding: 40px 20px;
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

function App() {
  const [currentScreen, setCurrentScreen] = useState('wish');
  const [selectedQuestions, setSelectedQuestions] = useState([]);
  const [quizResult, setQuizResult] = useState(null);
  const [userStats, setUserStats] = useState(() => {
    const saved = localStorage.getItem('userStats');
    return saved ? JSON.parse(saved) : {
      totalScore: 0,
      quizzesCompleted: 0,
      bestScore: 0,
      seasonRank: 0
    };
  });

  const [seasonData, setSeasonData] = useState(() => {
    const saved = localStorage.getItem('seasonData');
    if (saved) {
      const data = JSON.parse(saved);
      // 检查赛季是否过期（3个月）
      const seasonStart = new Date(data.seasonStart);
      const now = new Date();
      const monthsDiff = (now.getFullYear() - seasonStart.getFullYear()) * 12 +
                        (now.getMonth() - seasonStart.getMonth());
      if (monthsDiff >= 3) {
        return {
          seasonStart: now.toISOString(),
          seasonNumber: data.seasonNumber + 1,
          rankings: []
        };
      }
      return data;
    }
    return {
      seasonStart: new Date().toISOString(),
      seasonNumber: 1,
      rankings: []
    };
  });

  useEffect(() => {
    localStorage.setItem('userStats', JSON.stringify(userStats));
  }, [userStats]);

  useEffect(() => {
    localStorage.setItem('seasonData', JSON.stringify(seasonData));
  }, [seasonData]);

  const handleWishComplete = (selectedSet) => {
    setSelectedQuestions(selectedSet);
    setCurrentScreen('quiz');
  };

  const handleQuizComplete = (result) => {
    // 更新用户统计
    const newStats = {
      totalScore: userStats.totalScore + result.score,
      quizzesCompleted: userStats.quizzesCompleted + 1,
      bestScore: Math.max(userStats.bestScore, result.score),
      seasonRank: userStats.seasonRank
    };

    // 更新赛季排名
    const newRankings = [...seasonData.rankings];
    const username = localStorage.getItem('username') || '匿名用户';
    const existingIndex = newRankings.findIndex(r => r.userId === username);

    const rankData = {
      userId: username,
      username: username,
      score: result.score,
      correctRate: result.correctRate,
      timestamp: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      // 如果用户已经存在，只保留最高分
      if (result.score > newRankings[existingIndex].score) {
        newRankings[existingIndex] = rankData;
      }
    } else {
      newRankings.push(rankData);
    }

    newRankings.sort((a, b) => b.score - a.score);

    setQuizResult(result);
    setUserStats(newStats);
    setSeasonData({
      ...seasonData,
      rankings: newRankings
    });
    setCurrentScreen('result');
  };

  const handleSaveUsername = (username) => {
    // 用户名已保存后，更新当前排行榜
    const newRankings = [...seasonData.rankings];
    if (username && quizResult) {
      const existingIndex = newRankings.findIndex(r => r.userId === '匿名用户');
      if (existingIndex >= 0) {
        // 更新匿名用户的用户名
        newRankings[existingIndex].userId = username;
        newRankings[existingIndex].username = username;
      }
      setSeasonData({
        ...seasonData,
        rankings: newRankings
      });
    }
  };

  const getSeasonDaysRemaining = () => {
    const seasonStart = new Date(seasonData.seasonStart);
    const seasonEnd = new Date(seasonStart);
    seasonEnd.setMonth(seasonEnd.getMonth() + 3);
    const now = new Date();
    const daysRemaining = Math.ceil((seasonEnd - now) / (1000 * 60 * 60 * 24));
    return Math.max(0, daysRemaining);
  };

  return (
    <AppContainer>
      <Header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Logo>拓巨跨境知识测试</Logo>
        <NavButtons>
          <NavButton
            active={currentScreen === 'wish' || currentScreen === 'quiz' || currentScreen === 'result'}
            onClick={() => setCurrentScreen('wish')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            祈愿
          </NavButton>
          <NavButton
            active={currentScreen === 'leaderboard'}
            onClick={() => setCurrentScreen('leaderboard')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            排行榜
          </NavButton>
        </NavButtons>
      </Header>

      <MainContent>
        <AnimatePresence mode="wait">
          {currentScreen === 'wish' && (
            <WishScreen
              key="wish"
              onComplete={handleWishComplete}
              userStats={userStats}
            />
          )}
          {currentScreen === 'quiz' && (
            <QuizScreen
              key="quiz"
              questions={selectedQuestions}
              onComplete={handleQuizComplete}
            />
          )}
          {currentScreen === 'result' && (
            <ResultScreen
              key="result"
              result={quizResult}
              onBack={() => setCurrentScreen('wish')}
              onViewLeaderboard={() => setCurrentScreen('leaderboard')}
              onSaveUsername={handleSaveUsername}
            />
          )}
          {currentScreen === 'leaderboard' && (
            <LeaderboardScreen
              key="leaderboard"
              seasonData={seasonData}
              userStats={userStats}
              daysRemaining={getSeasonDaysRemaining()}
              onBack={() => setCurrentScreen('wish')}
            />
          )}
        </AnimatePresence>
      </MainContent>
    </AppContainer>
  );
}

export default App;
