import React from 'react';
import styled from 'styled-components';
import Button from './Button';

const Card = styled.div`
  background-color: ${({ theme }) => theme.cardBg};
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 4px 12px ${({ theme }) => theme.shadow};
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 16px ${({ theme }) => theme.shadow};
  }
`;

const Image = styled.img`
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 8px;
`;

const Title = styled.h2`
  font-size: 1rem;
  margin: 0.5rem 0;
  line-height: 1.2;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
`;

const Price = styled.p`
  font-weight: bold;
`;

const Rating = styled.p`
  color: gold;
  font-size: 0.9rem;
`;

const Tag = styled.span`
  display: inline-block;
  padding: 0.3rem 0.6rem;
  border-radius: 6px;
  font-size: 0.75rem;
  margin-bottom: 0.5rem;
  background-color: ${({ tag, theme }) =>
    tag === 'Novo' ? theme.primary : '#ff9800'};
  color: #fff;
`;

const ProductCard = ({ product }) => (
  <Card>
    <Image src={product.image} alt={product.title} loading="lazy" />
    <Title>{product.title}</Title>
    <Price>R$ {product.price.toFixed(2)}</Price>
    <Rating>★ {product.rating}</Rating>
    <Tag tag={product.tag}>{product.tag}</Tag>
    <Button variant="solid">Adicionar</Button>
  </Card>
);

export default ProductCard;