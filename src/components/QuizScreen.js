import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const Container = styled(motion.div)`
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
`;

const ProgressBar = styled(motion.div)`
  width: 100%;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  margin-bottom: 30px;
  overflow: hidden;
`;

const ProgressFill = styled(motion.div)`
  height: 100%;
  background: linear-gradient(90deg, #ffd700, #ff8c00);
  border-radius: 4px;
`;

const QuestionContainer = styled(motion.div)`
  background: rgba(0, 0, 0, 0.3);
  border-radius: 20px;
  padding: 40px;
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 215, 0, 0.3);
`;

const QuestionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
`;

const QuestionNumber = styled.span`
  font-size: 1.2rem;
  color: #ffd700;
  font-weight: bold;
`;

const QuestionType = styled.span`
  padding: 8px 20px;
  border-radius: 20px;
  background: ${props =>
    props.type === 'multiple'
      ? 'rgba(155, 89, 182, 0.2)'
      : 'rgba(52, 152, 219, 0.2)'
  };
  color: ${props =>
    props.type === 'multiple'
      ? '#9b59b6'
      : '#3498db'
  };
  border: 1px solid ${props =>
    props.type === 'multiple'
      ? '#9b59b6'
      : '#3498db'
  };
  font-size: 0.9rem;
`;

const QuestionText = styled(motion.h2)`
  font-size: 1.5rem;
  margin-bottom: 30px;
  line-height: 1.6;
  color: #fff;
`;

const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Option = styled(motion.button)`
  width: 100%;
  padding: 20px 30px;
  border: 2px solid ${props => {
    if (props.selected) return '#ffd700';
    if (props.correct) return '#2ecc71';
    if (props.incorrect) return '#e74c3c';
    return 'rgba(255, 255, 255, 0.2)';
  }};
  border-radius: 12px;
  background: ${props => {
    if (props.selected) return 'rgba(255, 215, 0, 0.1)';
    if (props.correct) return 'rgba(46, 204, 113, 0.2)';
    if (props.incorrect) return 'rgba(231, 76, 60, 0.2)';
    return 'rgba(0, 0, 0, 0.3)';
  }};
  color: ${props => {
    if (props.selected) return '#ffd700';
    if (props.correct) return '#2ecc71';
    if (props.incorrect) return '#e74c3c';
    return '#fff';
  }};
  font-size: 1.1rem;
  text-align: left;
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
    transform: translateX(10px);
  }

  &:disabled {
    cursor: not-allowed;
    pointer-events: none;
  }
`;

const NavigationButtons = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 40px;
`;

const NavButton = styled(motion.button)`
  padding: 15px 40px;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  background: ${props =>
    props.primary
      ? 'linear-gradient(135deg, #ffd700, #ff8c00)'
      : 'rgba(255, 255, 255, 0.1)'
  };
  color: ${props => props.primary ? '#1a1a2e' : '#fff'};
  cursor: pointer;
  border: ${props => !props.primary ? '2px solid rgba(255, 215, 0, 0.3)' : 'none'};

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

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
`;

const ResultOverlay = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ResultCard = styled(motion.div)`
  padding: 60px;
  border-radius: 20px;
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.2), rgba(255, 140, 0, 0.2));
  border: 3px solid #ffd700;
  text-align: center;
  max-width: 500px;
`;

const ResultTitle = styled.h2`
  font-size: 2.5rem;
  background: linear-gradient(135deg, #ffd700, #ff8c00);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 20px;
`;

const ResultScore = styled.div`
  font-size: 4rem;
  font-weight: bold;
  color: #ffd700;
  margin-bottom: 20px;
`;

const ResultStats = styled.div`
  display: flex;
  justify-content: space-around;
  margin: 30px 0;
`;

const StatBox = styled.div`
  text-align: center;
`;

const StatValue = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: ${props => props.color || '#fff'};
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: #a0aec0;
  margin-top: 5px;
`;

function QuizScreen({ questions, onComplete }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [questionResults, setQuestionResults] = useState({});
  const [allResults, setAllResults] = useState({}); // 追踪所有题目的结果

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  useEffect(() => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setQuestionResults({});
  }, [currentQuestionIndex]);

  const handleOptionClick = (optionIndex) => {
    if (isSubmitted) return;

    if (currentQuestion.type === 'single') {
      setSelectedAnswers({ [optionIndex]: true });
    } else {
      setSelectedAnswers(prev => ({
        ...prev,
        [optionIndex]: !prev[optionIndex]
      }));
    }
  };

  const handleSubmit = () => {
    if (Object.keys(selectedAnswers).length === 0) {
      alert('请至少选择一个答案');
      return;
    }

    setIsSubmitted(true);

    // 计算正确性
    const correctAnswers = currentQuestion.correctAnswer;
    const selectedOptions = Object.keys(selectedAnswers).map(Number).sort();

    let isCorrect;
    if (currentQuestion.type === 'single') {
      // 单选题：比较选中的选项和正确答案
      isCorrect = selectedOptions.length === 1 && selectedOptions[0] === correctAnswers;
    } else {
      // 多选题：比较选项数组
      isCorrect = JSON.stringify(selectedOptions) === JSON.stringify([...correctAnswers].sort());
    }

    const correctAnswerArray = currentQuestion.type === 'single'
      ? [correctAnswers]
      : [...correctAnswers];

    setQuestionResults({
      isCorrect,
      correctAnswers: correctAnswerArray
    });

    // 保存这道题的结果
    setAllResults(prev => ({
      ...prev,
      [currentQuestionIndex]: {
        isCorrect,
        selectedOptions,
        correctAnswers: correctAnswerArray
      }
    }));

    // 延迟后自动进入下一题
    setTimeout(() => {
      handleNext();
    }, 2000);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // 计算总分
      calculateAndSubmitResult();
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const calculateAndSubmitResult = () => {
    // 根据保存的所有题目结果计算得分
    let correctCount = 0;
    questions.forEach((question, index) => {
      if (allResults[index] && allResults[index].isCorrect) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / questions.length) * 100);
    const correctRate = score;

    onComplete({
      score,
      correctCount,
      totalCount: questions.length,
      correctRate
    });
  };

  return (
    <Container
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.5 }}
    >
      <ProgressBar>
        <ProgressFill
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </ProgressBar>

      <QuestionContainer>
        <QuestionHeader>
          <QuestionNumber>第 {currentQuestionIndex + 1} / {questions.length} 题</QuestionNumber>
          <QuestionType type={currentQuestion.type}>
            {currentQuestion.type === 'single' ? '单选题' : '多选题'}
          </QuestionType>
        </QuestionHeader>

        <QuestionText
          key={currentQuestionIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {currentQuestion.question}
        </QuestionText>

        <OptionsContainer>
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswers[index];
            // 处理正确答案的判断：单选题是数字，多选题是数组
            const correctAnswers = currentQuestion.type === 'single'
              ? [currentQuestion.correctAnswer]
              : (questionResults.correctAnswers || []);
            const isCorrect = isSubmitted && correctAnswers.includes(index);
            const isIncorrect = isSubmitted && isSelected && !isCorrect;

            return (
              <Option
                key={index}
                selected={isSelected}
                correct={isCorrect}
                incorrect={isIncorrect}
                disabled={isSubmitted}
                onClick={() => handleOptionClick(index)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={!isSubmitted ? { scale: 1.02 } : {}}
                whileTap={!isSubmitted ? { scale: 0.98 } : {}}
              >
                <span style={{ marginRight: '10px', fontWeight: 'bold' }}>
                  {String.fromCharCode(65 + index)}.
                </span>
                {option}
              </Option>
            );
          })}
        </OptionsContainer>

        <NavigationButtons>
          <NavButton
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0 || isSubmitted}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            上一题
          </NavButton>
          <NavButton
            primary
            onClick={handleSubmit}
            disabled={isSubmitted}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {isSubmitted ? '已提交' : '提交答案'}
          </NavButton>
        </NavigationButtons>
      </QuestionContainer>
    </Container>
  );
}

export default QuizScreen;
