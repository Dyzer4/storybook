import { Header } from './index'

export default {
  title: 'Components/Header',
  component: Header,
  argTypes: {
    logo: { control: 'text' },

    itemnav1: { control: 'text', table: { category: 'Menu' } },
    itemnav2: { control: 'text', table: { category: 'Menu' } },
    itemnav3: { control: 'text', table: { category: 'Menu' } },

    fontFamily: {
      control: { type: 'select' },
      options: [
        'Arial, sans-serif',
        'Inter, sans-serif',
        'Roboto, sans-serif',
        '"Poppins", sans-serif',
        '"Montserrat", sans-serif',
        '"Courier New", monospace'
      ],
      name: 'Fonte',
      table: { category: 'Tipografia' }
    },

    btntext1: { control: 'text', table: { category: 'Botão 1' } },
    btncolor1: { control: 'color', table: { category: 'Botão 1' } },
    fontcolor1: { control: 'color', table: { category: 'Botão 1' } },

    btntext2: { control: 'text', table: { category: 'Botão 2' } },
    btncolor2: { control: 'color', table: { category: 'Botão 2' } },
    fontcolor2: { control: 'color', table: { category: 'Botão 2' } }
  }
}

export const Default = {
  args: {
    logo: 'https://via.placeholder.com/100x40?text=Logo',

    itemnav1: 'Home',
    itemnav2: 'Sobre',
    itemnav3: 'Contato',

    fontFamily: 'Inter, sans-serif',

    btntext1: 'Login',
    btntext2: 'Cadastrar',

    btncolor1: '#2563eb',
    fontcolor1: '#ffffff',

    btncolor2: '#16a34a',
    fontcolor2: '#ffffff'
  }
}