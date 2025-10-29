import { useContext } from 'react';
import { NetworkContext } from '../context/networkContext';
function Notification() {
  const { isOnline, showNotification, message } = useContext(NetworkContext);
  if (!showNotification) return null;

  return (
    <div
      className={`mt-2 p-2 rounded-full text-sm ${
        isOnline ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}
    >
      {message}{' '}
    </div>
  );
}

export default Notification;
