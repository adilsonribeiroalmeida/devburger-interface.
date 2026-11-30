import { CategoriesCarousel } from "../../components/CategoriesCarousel";
import { OffersCarousel } from "../../components/OffersCarousel";
import { ProductsCarousel } from "../../components/ProductsCarousel";

import { useUser } from "../../contexts/UserContext";

import { Banner, Container, Content } from "./styles";

export function Home() {
     const { userInfo } = useUser();

     return (
          <div>
               <Banner>
                    <h1>Bem-vindo(a), {userInfo?.name || "visitante"}!</h1>
               </Banner>

               <Container>
                    <Content>
                         <CategoriesCarousel />
                         <OffersCarousel />
                         <ProductsCarousel />
                    </Content>
               </Container>
          </div>
     );
}