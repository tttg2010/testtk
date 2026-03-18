import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { questions } from '../data/questions';

const Container = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  min-height: calc(100vh - 100px);
  position: relative;
  z-index: 1;
`;

const Title = styled(motion.h2)`
  font-size: 2.5rem;
  background: linear-gradient(135deg, #ffd700, #ff8c00, #ffd700);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 10px;
  text-align: center;
  text-shadow: 0 0 40px rgba(255, 215, 0, 0.6);
  font-weight: bold;
  letter-spacing: 3px;
`;

const Subtitle = styled(motion.p)`
  font-size: 1rem;
  color: #a0aec0;
  margin-bottom: 30px;
  text-align: center;
`;

const UserInfo = styled.div`
  display: flex;
  gap: 60px;
  padding: 15px 50px;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 16px;
  border: 2px solid rgba(255, 215, 0, 0.3);
  margin-bottom: 40px;
  backdrop-filter: blur(15px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatValue = styled.div`
  font-size: 1.8rem;
  font-weight: bold;
  color: #ffd700;
  text-shadow: 0 0 15px rgba(255, 215, 0, 0.5);
`;

const StatLabel = styled.div`
  font-size: 0.85rem;
  color: #a0aec0;
  margin-top: 5px;
`;

const WishPool = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  max-width: 1000px;
  width: 100%;
  margin-bottom: 40px;
  position: relative;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (max-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const WishCard = styled(motion.div)`
  width: 100%;
  aspect-ratio: 3/4;
  border-radius: 8px;
  background: linear-gradient(180deg,
    ${props => {
      if (props.rarity === 'legendary') return 'rgba(255, 215, 0, 0.25) 0%, rgba(255, 140, 0, 0.12) 100%';
      if (props.rarity === 'epic') return 'rgba(147, 51, 234, 0.25) 0%, rgba(75, 0, 130, 0.12) 100%';
      return 'rgba(52, 152, 219, 0.25) 0%, rgba(30, 144, 255, 0.12) 100%';
    }}
  );
  border: ${props => {
    if (props.rarity === 'legendary') return '3px solid rgba(255, 215, 0, 0.7)';
    if (props.rarity === 'epic') return '3px solid rgba(155, 89, 182, 0.7)';
    return '3px solid rgba(52, 152, 219, 0.7)';
  }};
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 15px;

  /* 发光边框效果 */
  &::before {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    border-radius: 10px;
    background: linear-gradient(45deg,
      ${props => {
        if (props.rarity === 'legendary') return 'transparent 0%, rgba(255, 215, 0, 0.8) 50%, transparent 100%';
        if (props.rarity === 'epic') return 'transparent 0%, rgba(155, 89, 182, 0.8) 50%, transparent 100%';
        return 'transparent 0%, rgba(52, 152, 219, 0.8) 50%, transparent 100%';
      }}
    );
    z-index: -1;
    opacity: 0;
    transition: opacity 0.3s;
  }

  &:hover::before {
    opacity: 1;
  }

  &:hover {
    transform: translateY(-10px) scale(1.05);
    box-shadow: ${props => {
      if (props.rarity === 'legendary') return '0 20px 40px rgba(255, 215, 0, 0.5)';
      if (props.rarity === 'epic') return '0 20px 40px rgba(155, 89, 182, 0.5)';
      return '0 20px 40px rgba(52, 152, 219, 0.5)';
    }};
  }
`;

const CardStars = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 10px;
  z-index: 1;
`;

const Star = styled(motion.div)`
  width: 14px;
  height: 14px;
  color: ${props => props.rarity === 'legendary' ? '#ffd700' : props.rarity === 'epic' ? '#9b59b6' : '#3498db'};
  text-shadow: 0 0 8px currentColor;
  font-size: 14px;
`;

const CardIcon = styled.div`
  font-size: 2.5rem;
  margin-bottom: 8px;
  z-index: 1;
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.4));
`;

const CardTitle = styled.div`
  font-size: 0.85rem;
  font-weight: bold;
  color: #fff;
  text-align: center;
  margin-bottom: 4px;
  z-index: 1;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
`;

const CardRarity = styled.span`
  font-size: 0.65rem;
  padding: 2px 10px;
  border-radius: 10px;
  background: ${props => {
    if (props.rarity === 'legendary') return 'rgba(255, 215, 0, 0.25)';
    if (props.rarity === 'epic') return 'rgba(155, 89, 182, 0.25)';
    return 'rgba(52, 152, 219, 0.25)';
  }};
  color: ${props => {
    if (props.rarity === 'legendary') return '#ffd700';
    if (props.rarity === 'epic') return '#9b59b6';
    return '#3498db';
  }};
  border: 1px solid ${props => {
    if (props.rarity === 'legendary') return 'rgba(255, 215, 0, 0.6)';
    if (props.rarity === 'epic') return 'rgba(155, 89, 182, 0.6)';
    return 'rgba(52, 152, 219, 0.6)';
  }};
  z-index: 1;
`;

const WishButton = styled(motion.button)`
  padding: 15px 70px;
  border: none;
  border-radius: 30px;
  font-size: 1.3rem;
  font-weight: bold;
  background: linear-gradient(135deg, #ffd700 0%, #ff8c00 50%, #ffd700 100%);
  background-size: 200% 100%;
  color: #1a1a2e;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(255, 215, 0, 0.5);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
    transition: left 0.6s;
  }

  &:hover::before {
    left: 100%;
  }

  &:hover {
    background-position: 100% 0;
    box-shadow: 0 12px 35px rgba(255, 215, 0, 0.7);
    transform: translateY(-3px);
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const SelectedCard = styled(motion.div)`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 50px;
  border-radius: 20px;
  background: ${props => {
    if (props.rarity === 'legendary') {
      return 'linear-gradient(135deg, rgba(255, 215, 0, 0.25), rgba(255, 140, 0, 0.12))';
    }
    if (props.rarity === 'epic') {
      return 'linear-gradient(135deg, rgba(147, 51, 234, 0.25), rgba(75, 0, 130, 0.12))';
    }
    return 'linear-gradient(135deg, rgba(100, 149, 237, 0.25), rgba(30, 144, 255, 0.12))';
  }};
  border: 3px solid ${props => {
    if (props.rarity === 'legendary') return 'rgba(255, 215, 0, 0.8)';
    if (props.rarity === 'epic') return 'rgba(155, 89, 182, 0.8)';
    return 'rgba(52, 152, 219, 0.8)';
  }};
  text-align: center;
  z-index: 1000;
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
`;

const Backdrop = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(5px);
  z-index: 999;
`;

function WishScreen({ onComplete, userStats }) {
  const [selectedCard, setSelectedCard] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  // 卡片图标
  const getCardIcon = (rarity) => {
    if (rarity === 'legendary') return '✨';
    if (rarity === 'epic') return '💫';
    return '💠';
  };

  const getStarCount = (rarity) => {
    if (rarity === 'legendary') return 5;
    if (rarity === 'epic') return 4;
    return 3;
  };

  // 将题目分成10组，每组10题
  const questionSets = [];
  const setCount = 10;
  const questionsPerSet = 10;

  for (let i = 0; i < setCount; i++) {
    const startIdx = i * questionsPerSet;
    const endIdx = startIdx + questionsPerSet;
    const setQuestions = questions.slice(startIdx, endIdx);

    // 根据难度设置稀有度（按原神标准：5星金色，4星紫色，3星蓝色）
    let rarity;
    if (i < 1) rarity = 'legendary'; // 1组5星传说级
    else if (i < 3) rarity = 'epic'; // 2组4星史诗级
    else rarity = 'rare'; // 7组3星稀有级

    questionSets.push({
      id: i + 1,
      name: `卷${i + 1}`,
      rarity: rarity,
      description: `${questionsPerSet}题`,
      questions: setQuestions
    });
  }

  const handleCardClick = (card) => {
    setSelectedCard(card);
  };

  const handleWishConfirm = () => {
    setIsAnimating(true);
    setTimeout(() => {
      onComplete(selectedCard.questions);
    }, 2000);
  };

  return (
    <Container
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <Title>祈愿</Title>
      <Subtitle>选择一组知识卷，开始答题挑战</Subtitle>

      <UserInfo>
        <StatItem>
          <StatValue>{userStats.totalScore}</StatValue>
          <StatLabel>总得分</StatLabel>
        </StatItem>
        <StatItem>
          <StatValue>{userStats.quizzesCompleted}</StatValue>
          <StatLabel>祈愿次数</StatLabel>
        </StatItem>
        <StatItem>
          <StatValue>{userStats.bestScore}</StatValue>
          <StatLabel>最高分</StatLabel>
        </StatItem>
      </UserInfo>

      <WishPool>
        {questionSets.map((set, index) => (
          <WishCard
            key={set.id}
            rarity={set.rarity}
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.05, type: 'spring', damping: 20 }}
            onClick={() => handleCardClick(set)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <CardStars>
              {[...Array(getStarCount(set.rarity))].map((_, i) => (
                <Star
                  key={i}
                  rarity={set.rarity}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 + 0.3 + i * 0.05 }}
                >
                  ★
                </Star>
              ))}
            </CardStars>
            <CardIcon>{getCardIcon(set.rarity)}</CardIcon>
            <CardTitle>{set.name}</CardTitle>
            <CardRarity rarity={set.rarity}>
              {set.rarity === 'legendary' ? '5星' : set.rarity === 'epic' ? '4星' : '3星'}
            </CardRarity>
          </WishCard>
        ))}
      </WishPool>

      <AnimatePresence>
        {selectedCard && !isAnimating && (
          <>
            <Backdrop
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCard(null)}
            />
            <SelectedCard
              rarity={selectedCard.rarity}
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 10 }}
              transition={{ type: 'spring', damping: 20 }}
            >
              <CardStars style={{ marginBottom: '25px', justifyContent: 'center' }}>
                {[...Array(getStarCount(selectedCard.rarity))].map((_, i) => (
                  <Star
                    key={i}
                    rarity={selectedCard.rarity}
                    style={{ fontSize: '20px', width: '20px', height: '20px' }}
                  >
                    ★
                  </Star>
                ))}
              </CardStars>
              <div style={{ fontSize: '5rem', marginBottom: '20px' }}>
                {getCardIcon(selectedCard.rarity)}
              </div>
              <CardTitle style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
                {selectedCard.name}
              </CardTitle>
              <CardRarity
                rarity={selectedCard.rarity}
                style={{ fontSize: '1.3rem', marginBottom: '25px' }}
              >
                {selectedCard.rarity === 'legendary' ? '5星传说' : selectedCard.rarity === 'epic' ? '4星史诗' : '3星稀有'}
              </CardRarity>
              <p style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '30px', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                {selectedCard.description}
              </p>
              <WishButton
                onClick={handleWishConfirm}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                开始祈愿
              </WishButton>
            </SelectedCard>
          </>
        )}
      </AnimatePresence>
    </Container>
  );
}

export default WishScreen;
