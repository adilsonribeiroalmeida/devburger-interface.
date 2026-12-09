import styled from "styled-components";

export const QuantityContainer = styled.div`
     display: flex;
     align-items: center;
     gap: 12px;

     span {
          min-width: 20px;
          text-align: center;
          font-weight: 600;
     }
`;

export const QuantityButton = styled.button`
     width: 30px;
     height: 30px;
     border: none;
     border-radius: 5px;
     background-color: #9758a6;
     color: #fff;
     font-size: 20px;
     font-weight: 600;
     cursor: pointer;
     transition: background-color 0.2s;

     &:hover {
          background-color: #6f387e;
     }

     &:active {
          opacity: 0.7;
     }
`;
export const ProductTotalPrice = styled.p`
     font-weight: bold;
`;

export const EmptyCart = styled.p`
     font-size: 20px;
     text-align: center;
     font-weight: bold;
     padding: 30px 0;
`;
export const TrashButton = styled.button`
     display: flex;
     align-items: center;
     justify-content: center;
     background: transparent;
     border: none;
     color: #9e1c00;
     cursor: pointer;
     padding: 5px;
     transition: opacity 0.2s;

     &:hover {
          opacity: 0.7;
     }

     &:active {
          transform: scale(0.95);
     }
`;