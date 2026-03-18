import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Container = styled(motion.div)`
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 40px;
`;

const Title = styled(motion.h1)`
  font-size: 3rem;
  background: linear-gradient(135deg, #ffd700, #ff8c00);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 20px;
`;

const SeasonInfo = styled(motion.div)`
  font-size: 1.2rem;
  color: #a0aec0;
  display: flex;
  justify-content: center;
  gap: 40px;
`;

const SeasonNumber = styled.span`
  color: #ffd700;
  font-weight: bold;
`;

const DaysRemaining = styled.span`
  color: #2ecc71;
  font-weight: bold;
`;

const LeaderboardContainer = styled(motion.div)`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 24px;
  border: 2px solid rgba(255, 215, 0, 0.3);
  overflow: hidden;
`;

const TopThree = styled.div`
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 40px;
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.1), rgba(255, 140, 0, 0.1));
`;

const PlayerCard = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 20px;
  border-radius: 20px;
  background: ${props => {
    if (props.rank === 1) return 'linear-gradient(135deg, rgba(255, 215, 0, 0.3), rgba(255, 140, 0, 0.3))';
    if (props.rank === 2) return 'linear-gradient(135deg, rgba(192, 192, 192, 0.3), rgba(160, 160, 160, 0.3))';
    if (props.rank === 3) return 'linear-gradient(135deg, rgba(205, 127, 50, 0.3), rgba(160, 82, 45, 0.3))';
    return 'rgba(0, 0, 0, 0.3)';
  }};
  border: 3px solid ${props => {
    if (props.rank === 1) return '#ffd700';
    if (props.rank === 2) return '#c0c0c0';
    if (props.rank === 3) return '#cd7f32';
    return 'rgba(255, 215, 0, 0.3)';
  }};
  width: ${props => props.rank === 1 ? '280px' : '240px'};
  position: relative;

  ${props => props.rank === 1 && `
    transform: translateY(-20px);
  `}
`;

const RankBadge = styled.div`
  position: absolute;
  top: -20px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: ${props => {
    if (props.rank === 1) return 'linear-gradient(135deg, #ffd700, #ff8c00)';
    if (props.rank === 2) return 'linear-gradient(135deg, #c0c0c0, #a0a0a0)';
    if (props.rank === 3) return 'linear-gradient(135deg, #cd7f32, #a0522d)';
    return 'rgba(255, 215, 0, 0.3)';
  }};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  color: ${props => props.rank <= 3 ? '#1a1a2e' : '#fff'};
  border: 3px solid ${props => {
    if (props.rank === 1) return '#ffd700';
    if (props.rank === 2) return '#c0c0c0';
    if (props.rank === 3) return '#cd7f32';
    return 'rgba(255, 215, 0, 0.3)';
  }};
`;

const PlayerAvatar = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${props => props.color || '#3498db'}, ${props => props.color || '#2980b9'});
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  margin-bottom: 15px;
  border: 3px solid ${props => {
    if (props.rank === 1) return '#ffd700';
    if (props.rank === 2) return '#c0c0c0';
    if (props.rank === 3) return '#cd7f32';
    return 'rgba(255, 255, 255, 0.3)';
  }};
`;

const PlayerName = styled.div`
  font-size: 1.1rem;
  font-weight: bold;
  color: #fff;
  margin-bottom: 10px;
  text-align: center;
`;

const PlayerScore = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #ffd700;
`;

const PlayerRate = styled.div`
  font-size: 0.9rem;
  color: #a0aec0;
  margin-top: 5px;
`;

const RankList = styled.div`
  padding: 20px;
`;

const RankItem = styled(motion.div)`
  display: flex;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 215, 0, 0.05);
  }

  &:last-child {
    border-bottom: none;
  }

  ${props => props.isCurrentUser && `
    background: rgba(255, 215, 0, 0.1);
    border: 1px solid rgba(255, 215, 0, 0.3);
  `}
`;

const RankNumber = styled.div`
  width: 50px;
  font-size: 1.5rem;
  font-weight: bold;
  color: ${props => {
    if (props.rank === 1) return '#ffd700';
    if (props.rank === 2) return '#c0c0c0';
    if (props.rank === 3) return '#cd7f32';
    return '#a0aec0';
  }};
`;

const RankItemAvatar = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${props => props.color || '#3498db'}, ${props => props.color || '#2980b9'});
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-right: 20px;
`;

const RankItemName = styled.div`
  flex: 1;
  font-size: 1.1rem;
  color: #fff;
`;

const RankItemScore = styled.div`
  font-size: 1.3rem;
  font-weight: bold;
  color: #ffd700;
  margin-right: 30px;
`;

const RankItemRate = styled.div`
  font-size: 1rem;
  color: #a0aec0;
`;

const BackButton = styled(motion.button)`
  margin: 40px auto 0;
  display: block;
  padding: 20px 60px;
  border: none;
  border-radius: 12px;
  font-size: 1.2rem;
  font-weight: bold;
  background: linear-gradient(135deg, #ffd700, #ff8c00);
  color: #1a1a2e;
  cursor: pointer;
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
    box-shadow: 0 10px 30px rgba(255, 215, 0, 0.3);
  }
`;

function LeaderboardScreen({ seasonData, userStats, daysRemaining, onBack }) {
  const topThree = seasonData.rankings.slice(0, 3);
  const otherRankings = seasonData.rankings.slice(3);
  const userRank = seasonData.rankings.findIndex(r => r.userId === 'current') + 1;

  const getAvatarColor = (rank) => {
    const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#e67e22'];
    return colors[rank % colors.length];
  };

  const getAvatarEmoji = (rank) => {
    const emojis = ['🎮', '🎯', '⚡', '🚀', '💎', '🏆', '⭐'];
    return emojis[rank % emojis.length];
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  return (
    <Container
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Header>
        <Title>赛季排行榜</Title>
        <SeasonInfo>
          <span>赛季 <SeasonNumber>#{seasonData.seasonNumber}</SeasonNumber></span>
          <span>剩余时间 <DaysRemaining>{daysRemaining}</DaysRemaining> 天</span>
        </SeasonInfo>
      </Header>

      <LeaderboardContainer>
        {topThree.length > 0 && (
          <TopThree>
            {topThree.map((player, index) => (
              <PlayerCard
                key={player.userId}
                rank={index + 1}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                <RankBadge rank={index + 1}>{index + 1}</RankBadge>
                <PlayerAvatar color={getAvatarColor(index)} rank={index + 1}>
                  {getAvatarEmoji(index)}
                </PlayerAvatar>
                <PlayerName>
                  {player.username || (player.userId === 'current' ? '你' : `玩家${index + 1}`)}
                </PlayerName>
                <PlayerScore>{player.score}</PlayerScore>
                <PlayerRate>正确率 {player.correctRate}%</PlayerRate>
              </PlayerCard>
            ))}
          </TopThree>
        )}

        <RankList>
          {otherRankings.map((player, index) => {
            const rank = index + 4;
            const currentUsername = localStorage.getItem('username') || '';
            const isCurrentUser = player.userId === currentUsername;
            return (
              <RankItem
                key={player.userId}
                rank={rank}
                isCurrentUser={isCurrentUser}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <RankNumber rank={rank}>{rank}</RankNumber>
                <RankItemAvatar color={getAvatarColor(rank)}>
                  {getAvatarEmoji(rank)}
                </RankItemAvatar>
                <RankItemName>
                  {player.username || (isCurrentUser ? '你' : `玩家${rank}`)}
                </RankItemName>
                <RankItemScore>{player.score}</RankItemScore>
                <RankItemRate>正确率 {player.correctRate}%</RankItemRate>
              </RankItem>
            );
          })}

          {userRank > 3 && !seasonData.rankings.find(r => r.userId === (localStorage.getItem('username') || '匿名用户')) && (
            <RankItem isCurrentUser={true}>
              <RankNumber rank={userRank}>{userRank}</RankNumber>
              <RankItemAvatar color={getAvatarColor(userRank)}>
                {getAvatarEmoji(userRank)}
              </RankItemAvatar>
              <RankItemName>你</RankItemName>
              <RankItemScore>-</RankItemScore>
              <RankItemRate>-</RankItemRate>
            </RankItem>
          )}
        </RankList>
      </LeaderboardContainer>

      <BackButton
        onClick={onBack}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        返回祈愿
      </BackButton>
    </Container>
  );
}

export default LeaderboardScreen;
