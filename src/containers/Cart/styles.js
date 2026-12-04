import styled from "styled-components";

import Background from "../../assets/background.svg";
import Texture from "../../assets/texture.svg";

export const Container = styled.div`
     width: 100%;
     min-height: 100vh;
     background-color: #f0f0f0;
     background-image: url("${Background}");
`;

export const Banner = styled.div`
     background-image: url("${Texture}");
     background-color: #1f1f1f;
     background-size: cover;
     background-position: center;

     display: flex;
     align-items: center;
     justify-content: center;

     height: 180px;

     img {
          width: 150px;
     }
`;

export const Title = styled.h1`
     font-size: 32px;
     font-weight: 800;
     padding-bottom: 12px;
     color: #61a120;
     text-align: center;
     position: relative;

     &::after {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          bottom: 0;
          content: "";
          width: 56px;
          height: 4px;
          background-color: #61a120;
     }
`;

export const Content = styled.div`
     display: grid;
     grid-template-columns: 1fr 20%;
     width: 100%;
     max-width: 1280px;
     margin: 40px auto;
     padding: 0 20px;
     gap: 30px;

     @media (max-width: 768px) {
          grid-template-columns: 1fr;
     }
`;