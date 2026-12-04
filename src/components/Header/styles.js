import styled from "styled-components";

export const Container = styled.header`
     width: 100%;
     background-color: #1f1f1f;
     padding: 12px 40px;
     color: #ffffff;
`;

export const Content = styled.div`
     max-width: 1280px;
     margin: 0 auto;
     display: flex;
     align-items: center;
     justify-content: space-between;
     flex-wrap: wrap;
     gap: 20px;
`;

export const Navigation = styled.nav`
     display: flex;
     align-items: center;
     gap: 20px;

     hr {
          height: 24px;
          width: 1px;
          border: none;
          background-color: #625e5e;
          margin: 0;
     }

     a {
          color: #ffffff;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          padding-bottom: 5px;
          border-bottom: 1px solid transparent;
          transition: color 200ms;

          &.active {
               color: #9758a6;
               border-bottom: 1px solid #9758a6;
          }

          &:hover {
               color: #9758a6;
          }
     }
`;

export const Options = styled.div`
     display: flex;
     align-items: center;
     gap: 20px;
`;

export const Profile = styled.div`
     display: flex;
     align-items: center;
     gap: 10px;
`;

export const ProfileText = styled.div`
     display: flex;
     flex-direction: column;
     gap: 4px;

     p {
          color: #ffffff;
          font-size: 14px;
          font-weight: 400;

          span {
               color: #9758a6;
               font-weight: 700;
          }
     }

     button {
          background: none;
          border: none;
          color: #ff5555;
          font-size: 14px;
          cursor: pointer;
          text-align: left;

          &:hover {
               text-decoration: underline;
          }
     }
`;


export const Cart = styled.div`
     display: flex;
     align-items: center;
     gap: 10px;
     color: #ffffff;
     text-decoration: none;
     cursor: pointer;
     transition: color 200ms;

     span {
          font-size: 14px;
     }

     &:hover {
          color: #9758a6;
     }
`;
