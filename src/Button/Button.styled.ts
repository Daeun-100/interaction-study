import styled from '@emotion/styled';

export const StyledButton = styled.button`
  background-color: #fd6c6e;
  color: white;
  border: none;
  cursor: pointer;

  width: 300px;
  height: 50px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  text-decoration: none;

  &:active {
    background-color: #f53e41;
  }
`;
