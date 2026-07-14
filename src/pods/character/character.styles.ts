import { css } from '@emotion/css';
import { theme } from '#core/theme';

export const root = css`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const detailRoot = css`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const backButton = css`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  align-self: flex-start;
  cursor: pointer;
  border: none;
  background: none;
  padding: 0.25rem 0;
  color: ${theme.palette.primary.main};
  font-size: 1rem;
  font-family: inherit;

  &:hover {
    opacity: 0.8;
  }
`;

export const detailLayout = css`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media (min-width: ${theme.breakpoints.values.sm}px) {
    flex-direction: row;
    align-items: flex-start;
  }
`;

export const imageColumn = css`
  flex-shrink: 0;
  width: 100%;
  max-width: 300px;
  margin: 0 auto;

  @media (min-width: ${theme.breakpoints.values.sm}px) {
    margin: 0;
  }
`;

export const image = css`
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 8px;
  display: block;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
`;

export const dataColumn = css`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const dataRow = css`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.5rem;
`;

export const dataLabel = css`
  font-weight: 600;
  min-width: 5rem;
`;
