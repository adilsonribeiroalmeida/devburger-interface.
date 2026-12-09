import { TrashIcon } from '@phosphor-icons/react';
import { Table } from '../Table';
import { useCartContext } from '../../contexts/CartContext';

import {
  QuantityContainer,
  QuantityButton,
  ProductTotalPrice,
  EmptyCart,
  TrashButton,
} from './styles';

export function CartItems () {
  const { cart, increaseProduct, decreaseProduct, deleteProduct } =
    useCartContext();

  return (
    <Table.Root>
      <Table.Header>
        <Table.Tr>
          <Table.Th aria-label='Imagem' />
          <Table.Th>Itens</Table.Th>
          <Table.Th>Preço</Table.Th>
          <Table.Th>Quantidade</Table.Th>
          <Table.Th>Total</Table.Th>
          <Table.Th aria-label='Excluir produto' />
        </Table.Tr>
      </Table.Header>

      <Table.Body>
        {cart?.length > 0 ? (
          cart.map((product) => (
            <Table.Tr key={product.id}>
              <Table.Td>
                <img src={product.url} alt={product.name} width={100} />
              </Table.Td>

              <Table.Td>{product.name}</Table.Td>

              {/* Preço unitário */}
              <Table.Td>
                {Number(product.price).toLocaleString('pt-BR', {
                  style: 'currency',
                  currency: 'BRL',
                })}
              </Table.Td>

              {/* Controle de quantidade */}
              <Table.Td>
                <QuantityContainer>
                  <QuantityButton
                    type='button'
                    onClick={() => decreaseProduct(product.id)}
                    aria-label={`Diminuir quantidade de ${product.name}`}
                  >
                    -
                  </QuantityButton>

                  <span>{product.quantity}</span>

                  <QuantityButton
                    type='button'
                    onClick={() => increaseProduct(product.id)}
                    aria-label={`Aumentar quantidade de ${product.name}`}
                  >
                    +
                  </QuantityButton>
                </QuantityContainer>
              </Table.Td>

              {/* Valor total do produto */}
              <Table.Td>
                <ProductTotalPrice>
                  {(product.price * product.quantity).toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })}
                </ProductTotalPrice>
              </Table.Td>

              {/* Excluir produto */}
              <Table.Td>
                <TrashButton
                  type='button'
                  onClick={() => deleteProduct(product.id)}
                  aria-label={`Excluir ${product.name}`}
                >
                  <TrashIcon size={20} weight='fill' />
                </TrashButton>
              </Table.Td>
            </Table.Tr>
          ))
        ) : (
          <Table.Tr>
            <Table.Td colSpan={6}>
              <EmptyCart>Carrinho vazio</EmptyCart>
            </Table.Td>
          </Table.Tr>
        )}
      </Table.Body>
    </Table.Root>
  );
}
