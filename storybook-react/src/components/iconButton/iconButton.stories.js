import { fn } from 'storybook/test'
import IconButton from './index.jsx';

export default {
  title: 'Components/IconButton',
  component: IconButton,
  argTypes: {
    src: { control: 'text' }
  },
}

export const Default = {
    args: {
        src: 'https://cdn-icons-png.flaticon.com/512/69/69544.png',
        alt: 'verificar'
    }
}
