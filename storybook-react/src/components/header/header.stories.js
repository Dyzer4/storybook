import { fn } from 'storybook/test'
import { Header } from './index'

export default {
  title: 'Components/Header',
  component: Header,
  argTypes: {
    logo: { control: 'text' },
    itemnav1: { control: 'text' },
    itemnav2: { control: 'text' },
    itemnav3: { control: 'text' },
    btntext1: { control: 'text' },
    btntext2: { control: 'text' },
  },
}

export const Default = {
  args: {
    logo: 'https://via.placeholder.com/100x40?text=Logo',
    itemnav1: 'Home',
    itemnav2: 'Sobre',
    itemnav3: 'Contato',
    btntext1: 'Login',
    btntext2: 'Cadastrar',
  },
}