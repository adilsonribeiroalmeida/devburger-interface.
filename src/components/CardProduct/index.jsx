import PropTypes from "prop-types";

import { Container, CardImage } from "./styles";
import { CardButton } from "../CardButton";
import { useCartContext } from "../../contexts/CartContext";

export function CardProduct({ product }) {
     const { addToCart } = useCartContext();

     return (
          <Container>
               {product.url && (
                    <CardImage
                         src={product.url}
                         alt={product.name}
                    />
               )}

               <h3>{product.name}</h3>

               <p>
                    {Number(product.price).toLocaleString("pt-BR", {
                         style: "currency",
                         currency: "BRL",
                    })}
               </p>

               <CardButton
                    onClick={() => {
                         addToCart(product);
                         alert(`${product.name} adicionado ao carrinho!`);
                    }}
               />
          </Container>
     );
}

CardProduct.propTypes = {
     product: PropTypes.object.isRequired,
};