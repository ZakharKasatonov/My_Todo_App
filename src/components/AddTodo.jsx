import { useEffect, useRef, useState } from 'react';
import DeadLineBlock from './DeadLineBlock';
import MicrophoneIcon from '../assets/icons8-микрофон-48.png';
export default function AddTodo({ handleAddTodo }) {
  const [text, setText] = useState('');
  const [deadLine, setDeadLine] = useState('');
  const [showDeadLineInput, setShowDeadLineInput] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const textRef = useRef('');
  const startListening = () => {
    if (recognition) {
      recognition.start();
      setIsListening(true);
    }
  };

  const stopListening = () => {
    if (recognition) {
      recognition.stop();
      setIsListening(false);
      setText(textRef.current);
    }
  };
  const toggleListen = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  function handleChangeText(e) {
    setText(e.target.value);
  }

  const handleCancelDeadLine = () => {
    setDeadLine('');
    setShowDeadLineInput(false);
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognitionInstance = new SpeechRecognition();
        recognitionInstance.continuous = true;
        recognitionInstance.lang = 'ru-RU';
        recognitionInstance.interimResults = true;
        recognitionInstance.onresult = event => {
          let final = '';
          let term = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            let transcript = event.results[i][0].transcript;
            if (event.results[i].isFinal) {
              final += transcript;
            } else {
              term += transcript;
            }
            if (final) {
              textRef.current += final;
              setText(textRef.current);
            } else {
              setText(textRef.current + term);
            }
          }
        };
        recognitionInstance.onerror = e => {
          console.error('error in voice', e.error);
          stopListening();
        };

        recognitionInstance.onend = () => {
          if (isListening) {
            recognitionInstance.start;
          }
        };

        setRecognition(recognitionInstance);
      }
    }
    return () => {
      if (recognition) {
        recognition.stop();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isListening]);

  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim()) {
      handleAddTodo(text, deadLine);
      setText('');
      setDeadLine('');
      setShowDeadLineInput(false);
      textRef.current = '';
    } else {
      alert('Add name of Todo');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className='flex justify-center items-center flex-col'
    >
      <div className='relative flex items-center justify-center rounded-full p-4 border-2  border-btn-light dark:border-btn-dark'>
        <input
          id='todoName'
          type='text'
          value={text}
          onChange={handleChangeText}
          name='NameTodo'
          placeholder=''
          className='peer ml-3 outline-0 focus:outline-0 border-b dark:border-btn-light border-btn-dark dark:text-text-dark dark:placeholder:text-text-dark'
        />
        <label
          htmlFor='todoName'
          className='bg-bg-light cursor-text dark:bg-bg-dark px-2 absolute left-6 top-4 text-text-light dark:text-text-dark transition-all duration-300 peer-focus:-top-4 peer-hover:-top-4 peer-not-placeholder-shown:-top-4'
        >
          name of todo
        </label>
        <button
          type='button'
          className={` cursor-pointer transition-colors duration-300 flex items-center justify-center rounded-full ${
            isListening ? 'bg-red-500 hover:bg-red-600' : ' hover:bg-gray-400 '
          }`}
          title={isListening ? 'Off microphone' : 'Onn microphone'}
        >
          <img
            className='size-7.5 cursor-pointer'
            src={MicrophoneIcon}
            alt='Microphone'
            onClick={toggleListen}
          />
        </button>
        <button
          disabled={isListening}
          className='text-text-light dark:text-text-dark '
          type='submit'
        >
          <img
            width='30'
            height='30'
            src='https://img.icons8.com/nolan/64/add.png'
            alt='add'
            className='cursor-pointer'
          />
        </button>
      </div>
      <DeadLineBlock
        showDeadLineInput={showDeadLineInput}
        deadLine={deadLine}
        setDeadLine={setDeadLine}
        handleCancelDeadLine={handleCancelDeadLine}
        setShowDeadLineInput={setShowDeadLineInput}
      />
      {isListening && (
        <div className='mt-3 text-s text-blue-500 flex items-center left-0 mr-22'>
          <div className='w-3 h-3 rounded-full animate-pulse bg-red-400 mr-2'></div>
          <span>Recoding start...</span>
        </div>
      )}
    </form>
  );
}
