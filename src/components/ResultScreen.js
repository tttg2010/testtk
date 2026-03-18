import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleEffect from './ParticleEffect';

const UsernameInput = styled(motion.input)`
  width: 100%;
  max-width: 400px;
  padding: 15px 25px;
  border: 2px solid ${props => props.rarity === 'legendary' ? 'rgba(255, 215, 0, 0.6)' :
    props.rarity === 'epic' ? 'rgba(155, 89, 182, 0.6)' :
    'rgba(52, 152, 219, 0.6)'};
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.4);
  color: #fff;
  font-size: 1.1rem;
  text-align: center;
  outline: none;
  margin-bottom: 20px;
  transition: all 0.3s ease;

  &::placeholder {
    color: rgba(255, 255, 255, 0.4);
  }

  &:focus {
    border-color: ${props => props.rarity === 'legendary' ? 'rgba(255, 215, 0, 0.9)' :
      props.rarity === 'epic' ? 'rgba(155, 89, 182, 0.9)' :
      'rgba(52, 152, 219, 0.9)'};
    box-shadow: 0 0 20px ${props => props.rarity === 'legendary' ? 'rgba(255, 215, 0, 0.3)' :
      props.rarity === 'epic' ? 'rgba(155, 89, 182, 0.3)' :
      'rgba(52, 152, 219, 0.3)'};
  }
`;

const Container = styled(motion.div)`
  max-width: 800px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const ResultCard = styled(motion.div)`
  background: ${props => {
    if (props.rarity === 'legendary') {
      return 'linear-gradient(135deg, rgba(255, 215, 0, 0.15), rgba(255, 140, 0, 0.08))';
    }
    if (props.rarity === 'epic') {
      return 'linear-gradient(135deg, rgba(138, 43, 226, 0.15), rgba(75, 0, 130, 0.08))';
    }
    return 'linear-gradient(135deg, rgba(100, 149, 237, 0.15), rgba(30, 144, 255, 0.08))';
  }};
  border-radius: 24px;
  padding: 60px;
  border: 3px solid ${props => {
    if (props.rarity === 'legendary') return 'rgba(255, 215, 0, 0.6)';
    if (props.rarity === 'epic') return 'rgba(155, 89, 182, 0.6)';
    return 'rgba(52, 152, 219, 0.6)';
  }};
  text-align: center;
  position: relative;
  overflow: hidden;
  backdrop-filter: blur(10px);

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, ${props => {
      if (props.rarity === 'legendary') return 'rgba(255, 215, 0, 0.1)';
      if (props.rarity === 'epic') return 'rgba(155, 89, 182, 0.1)';
      return 'rgba(52, 152, 219, 0.1)';
    }} 0%, transparent 50%);
    animation: rotate 10s linear infinite;
  }

  @keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const Title = styled(motion.h1)`
  font-size: 3rem;
  background: linear-gradient(135deg, #ffd700, #ff8c00);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 40px;
  position: relative;
  z-index: 1;
`;

const ScoreContainer = styled(motion.div)`
  position: relative;
  z-index: 1;
  margin-bottom: 40px;
`;

const Score = styled.div`
  font-size: 6rem;
  font-weight: bold;
  background: linear-gradient(135deg, #ffd700, #ff8c00);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
  margin-bottom: 10px;
`;

const ScoreLabel = styled.div`
  font-size: 1.5rem;
  color: #a0aec0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin: 40px 0;
  position: relative;
  z-index: 1;
`;

const StatBox = styled(motion.div)`
  padding: 30px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 16px;
  border: 2px solid ${props => props.color || 'rgba(255, 215, 0, 0.3)'};
`;

const StatValue = styled.div`
  font-size: 2.5rem;
  font-weight: bold;
  color: ${props => props.color || '#ffd700'};
  margin-bottom: 10px;
`;

const StatLabel = styled.div`
  font-size: 1rem;
  color: #a0aec0;
`;

const RankBadge = styled(motion.div)`
  display: inline-block;
  padding: 20px 60px;
  border-radius: 50px;
  background: ${props => {
    if (props.rank === 1) return 'linear-gradient(135deg, #ffd700, #ff8c00)';
    if (props.rank === 2) return 'linear-gradient(135deg, #c0c0c0, #a0a0a0)';
    if (props.rank === 3) return 'linear-gradient(135deg, #cd7f32, #a0522d)';
    return 'linear-gradient(135deg, rgba(255, 255, 255, 0.15), rgba(255, 255, 255, 0.05))';
  }};
  color: ${props => props.rank <= 3 ? '#1a1a2e' : '#fff'};
  font-size: 2rem;
  font-weight: bold;
  margin-top: 20px;
  position: relative;
  z-index: 1;
  border: 3px solid ${props => {
    if (props.rank === 1) return 'rgba(255, 215, 0, 0.8)';
    if (props.rank === 2) return 'rgba(192, 192, 192, 0.8)';
    if (props.rank === 3) return 'rgba(205, 127, 50, 0.8)';
    return 'rgba(255, 215, 0, 0.3)';
  }};
  box-shadow: ${props => {
    if (props.rank === 1) return '0 10px 30px rgba(255, 215, 0, 0.4)';
    if (props.rank === 2) return '0 10px 30px rgba(192, 192, 192, 0.4)';
    if (props.rank === 3) return '0 10px 30px rgba(205, 127, 50, 0.4)';
    return 'none';
  }};
`;

const ButtonsContainer = styled.div`
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-top: 40px;
  position: relative;
  z-index: 1;
`;

const Button = styled(motion.button)`
  padding: 20px 50px;
  border: none;
  border-radius: 12px;
  font-size: 1.2rem;
  font-weight: bold;
  background: ${props =>
    props.primary
      ? 'linear-gradient(135deg, #ffd700, #ff8c00)'
      : 'rgba(255, 255, 255, 0.1)'
  };
  color: ${props => props.primary ? '#1a1a2e' : '#fff'};
  cursor: pointer;
  border: ${props => !props.primary ? '2px solid rgba(255, 215, 0, 0.3)' : 'none'};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
    transition: left 0.5s;
  }

  &:hover::before {
    left: 100%;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  }
`;

function ResultScreen({ result, onBack, onViewLeaderboard, onSaveUsername }) {
  const [showParticles, setShowParticles] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [username, setUsername] = useState('');
  const [showUsernameInput, setShowUsernameInput] = useState(true);
  const [hasSavedUsername, setHasSavedUsername] = useState(false);

  // 检查是否已经有用户名
  useEffect(() => {
    const savedUsername = localStorage.getItem('username');
    if (savedUsername) {
      setUsername(savedUsername);
      setHasSavedUsername(true);
      setShowUsernameInput(false);
    }
  }, []);

  useEffect(() => {
    // 粒子效果显示2秒后显示内容
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const getGrade = (score) => {
    if (score >= 90) return { grade: 'SS', color: '#ffd700', rank: 1, rarity: 'legendary' };
    if (score >= 80) return { grade: 'S', color: '#c0c0c0', rank: 2, rarity: 'epic' };
    if (score >= 70) return { grade: 'A', color: '#cd7f32', rank: 3, rarity: 'epic' };
    if (score >= 60) return { grade: 'B', color: '#3498db', rank: 0, rarity: 'rare' };
    if (score >= 50) return { grade: 'C', color: '#9b59b6', rank: 0, rarity: 'rare' };
    return { grade: 'D', color: '#e74c3c', rank: 0, rarity: 'rare' };
  };

  const { grade, color, rank, rarity } = getGrade(result.score);

  const handleSaveUsername = () => {
    if (username.trim()) {
      localStorage.setItem('username', username.trim());
      setHasSavedUsername(true);
      setShowUsernameInput(false);
      if (onSaveUsername) {
        onSaveUsername(username.trim());
      }
    }
  };

  const handleSkipUsername = () => {
    setShowUsernameInput(false);
    if (onSaveUsername) {
      onSaveUsername('');
    }
  };

  return (
    <Container>
      <AnimatePresence>
        {showParticles && (
          <ParticleEffect
            key="particles"
            rarity={rarity}
            onComplete={() => setShowParticles(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showContent && (
          <ResultCard
            rarity={rarity}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.5, type: 'spring', damping: 25 }}
          >
            <Title
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              祈愿完成！
            </Title>

            <ScoreContainer
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
            >
              <Score>{result.score}</Score>
              <ScoreLabel>总分</ScoreLabel>
            </ScoreContainer>

            <StatsGrid>
              <StatBox
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                color="#2ecc71"
              >
                <StatValue>{result.correctCount}</StatValue>
                <StatLabel>正确题数</StatLabel>
              </StatBox>

              <StatBox
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                color="#e74c3c"
              >
                <StatValue>{result.totalCount - result.correctCount}</StatValue>
                <StatLabel>错误题数</StatLabel>
              </StatBox>

              <StatBox
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                color="#ffd700"
              >
                <StatValue>{result.correctRate}%</StatValue>
                <StatLabel>正确率</StatLabel>
              </StatBox>
            </StatsGrid>

            <RankBadge
              rank={rank}
              rarity={rarity}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 1, type: 'spring', damping: 20 }}
            >
              {grade}级
            </RankBadge>

            <AnimatePresence>
              {showUsernameInput && !hasSavedUsername && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: 1.1 }}
                  style={{ marginTop: '30px' }}
                >
                  <UsernameInput
                    rarity={rarity}
                    type="text"
                    placeholder="输入你的昵称（可选）"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    maxLength={20}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        handleSaveUsername();
                      }
                    }}
                  />
                  <ButtonsContainer style={{ justifyContent: 'center' }}>
                    <Button
                      onClick={handleSaveUsername}
                      primary
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      保存昵称
                    </Button>
                    <Button
                      onClick={handleSkipUsername}
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      跳过
                    </Button>
                  </ButtonsContainer>
                </motion.div>
              )}
            </AnimatePresence>

            {!showUsernameInput && (
              <ButtonsContainer>
                <Button
                  onClick={onBack}
                  primary
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  再次祈愿
                </Button>
                <Button
                  onClick={onViewLeaderboard}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.3 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  查看排行
                </Button>
              </ButtonsContainer>
            )}
          </ResultCard>
        )}
      </AnimatePresence>
    </Container>
  );
}

export default ResultScreen;
