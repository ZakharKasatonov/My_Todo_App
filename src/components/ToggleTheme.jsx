import Notification from './Notification';
import NetworkProvider from '../provider/NetworkProvider';
import { FaSun, FaMoon } from 'react-icons/fa';
const ToggleTheme = ({ theme, toogleTheme }) => {
  return (
    <div>
      <div className='flex itemx-center justify-center'>
        <button className='relative' onClick={toogleTheme}>
          <div className='h-7 w-14 shadow-inner rounded-full transition-colors duration-1 bg-btn-light dark:bg-btn-dark'></div>
          <div
            className='text-sm absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full
          shados-md transform transition-transform  duration-300 translate-x-0 dark:translate-x-7 flex items-center justify-center'
          >
            {theme === 'light' ? (
              <FaSun className='text-yellow-400 ' />
            ) : (
              <FaMoon className='text-btn-dark-hv ' />
            )}
          </div>
        </button>
      </div>
      <NetworkProvider>
        <Notification />
      </NetworkProvider>
    </div>
  );
};
export default ToggleTheme;
