import { UserCircle, ShoppingCart } from "@phosphor-icons/react";
import { NavLink, useNavigate } from "react-router-dom";

import { useUser } from "../../contexts/UserContext";

import {
     Container,
     Content,
     Navigation,
     Options,
     Profile,
     ProfileText,
     Cart,
} from "./styles";

export function Header() {
     const { userInfo, logout } = useUser();
     const navigate = useNavigate();

     function handleLogout() {
          logout();
          navigate("/login", { replace: true });
     }

     return (
          <Container>
               <Content>
                    <Navigation>
                         <NavLink to="/home">Home</NavLink>

                         <hr aria-hidden="true" />

                         <NavLink to="/menu">Cardápio</NavLink>
                    </Navigation>

                    <Options>
                         <Profile>
                              <UserCircle size={24} />
                              <ProfileText>
                                   <p>
                                        Olá, <span>{userInfo?.name || "visitante"}</span>
                                   </p>

                                   <button
                                        type="button"
                                        onClick={handleLogout}
                                   >
                                        Sair
                                   </button>
                              </ProfileText>
                         </Profile>

                         <Cart as={NavLink} to="/carrinho">
                              <ShoppingCart size={24} />
                              <span>Carrinho</span>
                         </Cart>
                    </Options>
               </Content>
          </Container>
     );
}