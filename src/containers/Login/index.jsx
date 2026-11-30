import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import * as yup from 'yup';

import Logo from '../../assets/logo.svg';
import { Button } from '../../components/Button';
import api from '../../services/api';
import { useUser } from '../../contexts/UserContext';

import {
     Container,
     Form,
     InputContainer,
     LeftContainer,
     RightContainer,
     Title,
     Link,
} from './styles';

export function Login() {
     const navigate = useNavigate();
     const { putUserData } = useUser();
     
     const schema = yup
          .object({
               email: yup
                    .string()
                    .email('Digite um email válido')
                    .required('O e-mail é obrigatório'),

               password: yup
                    .string()
                    .min(6, 'A senha deve ter pelo menos 6 caracteres')
                    .required('Digite uma senha válida'),
          })
          .required();

     const {
          register,
          handleSubmit,
          formState: { errors },
     } = useForm({
          resolver: yupResolver(schema),
     });

    const onSubmit = async (data) => {
     try {
          const response = await toast.promise(
               api.post('/sessions', {
                    email: data.email,
                    password: data.password,
               }),
               {
                    pending: 'Verificando seus dados...',
                    success: 'Seja bem-vindo(a) 👌',
                    error: 'E-mail ou senha incorretos 🤯',
               }
          );

          putUserData(response.data);

          setTimeout(() => {
               navigate('/home');
          }, 2000);

     } catch (error) {
          console.error(
               'Erro ao realizar login:',
               error.response?.status || error.message
          );
     }
};

     return (
          <Container>
               <LeftContainer>
                    <img src={Logo} alt="logo-devburger" />
               </LeftContainer>

               <RightContainer>
                    <Title>
                         Olá, seja bem-vindo ao <span>Dev Burguer!</span>
                         <br />
                         Acesse com seu <span>login e senha.</span>
                    </Title>

                    <Form onSubmit={handleSubmit(onSubmit)}>
                         <InputContainer>
                              <label>Email</label>

                              <input
                                   type="email"
                                   autoComplete="email"
                                   {...register('email')}
                              />

                              {errors?.email && (
                                   <span>{errors?.email?.message}</span>
                              )}
                         </InputContainer>

                         <InputContainer>
                              <label>Senha</label>

                              <input
                                   type="password"
                                   autoComplete="current-password"
                                   {...register('password')}
                              />

                              {errors?.password && (
                                   <span>{errors?.password?.message}</span>
                              )}
                         </InputContainer>

                         <Button type="submit">
                              Entrar
                         </Button>
                    </Form>

                    <p>
                         Não possui conta? <Link to="/register">Clique aqui</Link>
                    </p>
               </RightContainer>
          </Container>
     );
}