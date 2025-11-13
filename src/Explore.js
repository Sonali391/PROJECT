// src/ExploreMore.js

import React, { useState } from 'react';
import styled from 'styled-components';

const ExploreMore = () => {
  const [selectedBook, setSelectedBook] = useState(null);

  const books = [
    {
      src: 'https://i.pinimg.com/originals/fc/c1/02/fcc1022e3efa72d82c605656ce44e0b2.jpg',
      title: 'Book 1',
      description: 'A thrilling mystery novel that keeps you on the edge of your seat.',
    },
    {
      src: 'https://i.pinimg.com/originals/8f/40/28/8f4028675de8fa4d44c828b76c6b881f.jpg',
      title: 'Book 2',
      description: 'An inspiring story of resilience and courage against all odds.',
    },
    {
      src: 'https://i.pinimg.com/736x/36/90/ee/3690eea4c1aa0ae57265f07285eb92c3.jpg',
      title: 'Book 3',
      description: 'A captivating tale of love and loss that touches the heart.',
    },
    {
      src: 'https://i.pinimg.com/236x/99/49/c6/9949c653b931f09872df06f8705c5e5d.jpg',
      title: 'Book 4',
      description: 'A historical fiction novel set in a turbulent time.',
    },
    {
      src: 'https://i.pinimg.com/736x/4f/69/02/4f69023e37ab045a6165e9284a063beb.jpg',
      title: 'Book 5',
      description: 'A mind-bending science fiction story with unexpected twists.',
    },
    {
      src: 'https://i.pinimg.com/474x/fb/af/1f/fbaf1f63ca6fd22eda68687ee52864e0.jpg',
      title: 'Book 6',
      description: 'A motivational book that helps you achieve personal growth.',
    },
  ];

  const closeModal = () => setSelectedBook(null);

  return (
    <Container>
      {books.map((book, index) => (
        <ImageContainer key={index} onClick={() => setSelectedBook(book)}>
          <Image src={book.src} alt={`Book ${index + 1}`} />
        </ImageContainer>
      ))}

      {selectedBook && (
        <Modal onClick={closeModal}>
          <ModalContent onClick={(e) => e.stopPropagation()}>
            <ModalImage src={selectedBook.src} alt={selectedBook.title} />
            <ModalInfo>
              <Title>{selectedBook.title}</Title>
              <Description>{selectedBook.description}</Description>
            </ModalInfo>
          </ModalContent>
        </Modal>
      )}
    </Container>
  );
};

export default ExploreMore;

// Styled Components
const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
`;

const ImageContainer = styled.div`
  width: 200px;
  height: 300px;
  cursor: pointer;
  overflow: hidden;

  &:hover img {
    transform: scale(1.1);
  }
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 8px;
  overflow: hidden;
  max-width: 600px;
  width: 90%;
`;

const ModalImage = styled.img`
  width: 100%;
  height: auto;
`;

const ModalInfo = styled.div`
  padding: 16px;
  text-align: center;
`;

const Title = styled.h4`
  margin: 0;
  font-size: 20px;
`;

const Description = styled.p`
  margin: 8px 0 0;
  font-size: 16px;
  color: #555;
`;
