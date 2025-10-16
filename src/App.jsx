import { useEffect, useMemo, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const score = useRef()
  const [timer, setTimer] = useState(0);
  const textareabox = useRef(null)
  const [running, setRunning] = useState(false)
  const intervelRef = useRef(null)
  const targetText = "Hello world this is Sreehari!"
  const [input, setInput] = useState('');
  const [show ,setShow] = useState(0);
  useEffect(() => {
    textareabox.current.focus()
    
  }, [])

  useEffect(() => {
    if (running) {
   
      intervelRef.current = setInterval(() => {
        setTimer(t => t + 1)
      }, 1000)
      

    }
    else {
      clearInterval(intervelRef.current)
    }
  }, [running])

  const handeltimer = (() => {
    if (!running) {
      setRunning(true);
    }
  })

  const wpm = useMemo(() => {
    if (timer === 0) return 0
    return ((input.length * 60) / (5 * timer)).toFixed(1)
  }, [input, timer])


  let accuracy = useMemo(() => {
    if (input.length === 0) return 0
    let correct = 0
    for (let i = 0; i < input.length; i++) {
      if (input[i] === targetText[i]) correct++
    }
    return ((correct / targetText.length) * 100).toFixed(2)
  }, [input])


  function reset() {
    setRunning(false);
    setTimer(0);
    setInput("");
    textareabox.current.value = '';
    textareabox.current.focus();
    accuracy = 0;
  }



 

  return (
    <>
      <h2 className='m-10 p-10 font-bold'>Typing speed Calculator</h2>
      <p ><b>Target :</b>Hello world this is Sreehari!</p>
      <textarea
        ref={textareabox}
        onChange={(event) => {
          handeltimer()
          setInput(event.target.value)
        }}
        placeholder='Type the Target content here..'
        cols={50}
        rows={5}
      >
      </textarea>
      <p>Time : {timer} s</p>
      <p>Accuracy : {accuracy}%</p>
       {input.length == targetText.length && accuracy==100?(
      <h4 ref={score}>Score : {wpm} WPM </h4>):
      <h1></h1>
      }

      <button className='bg-black text-white p-2' onClick={reset}>reset</button>
    </>
  )
}

export default App