import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const ParticleContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 999;
  overflow: hidden;
`;

const Particle = styled(motion.div)`
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
`;

function ParticleEffect({ rarity, onComplete }) {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // 根据稀有度生成粒子
    const particleCount = rarity === 'legendary' ? 50 : rarity === 'epic' ? 30 : 20;
    const newParticles = [];

    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 6 + 2,
        duration: Math.random() * 3 + 2,
        delay: Math.random() * 0.5
      });
    }

    setParticles(newParticles);

    // 动画结束后清理
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 3500);

    return () => clearTimeout(timer);
  }, [rarity, onComplete]);

  const getColor = () => {
    if (rarity === 'legendary') return ['#ffd700', '#ff8c00', '#ffed4a'];
    if (rarity === 'epic') return ['#9b59b6', '#8e44ad', '#d4a5e8'];
    return ['#3498db', '#2980b9', '#85c1e9'];
  };

  const colors = getColor();

  return (
    <ParticleContainer>
      {particles.map(particle => (
        <Particle
          key={particle.id}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            background: colors[Math.floor(Math.random() * colors.length)],
            boxShadow: `0 0 ${particle.size * 2}px ${colors[Math.floor(Math.random() * colors.length)]}`
          }}
          initial={{ opacity: 1, scale: 0, y: 0 }}
          animate={{
            opacity: 0,
            scale: [0, 1, 0],
            y: [0, -Math.random() * 200 - 50]
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            ease: 'easeOut'
          }}
        />
      ))}
    </ParticleContainer>
  );
}

export default ParticleEffect;
