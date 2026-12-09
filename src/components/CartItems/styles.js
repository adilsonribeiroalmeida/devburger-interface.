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
