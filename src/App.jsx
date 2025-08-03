import { useRef, useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  const [state] = useState({
    hoursState: Array.from({ length: 100 }, (_, i) => i),
    minutesState: Array.from({ length: 60 }, (_, i) => i),
    secondsState: Array.from({ length: 60 }, (_, i) => i)
  })

  const [selectState, setSelectState] = useState({
    hours: '00',
    minutes: '00',
    seconds: '00',
  })

  const [timerRunning, setTimerRunning] = useState(false)
  const [timerPaused, setTimerPaused] = useState(false)
  const timerRef = useRef(null)

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setSelectState(prev => {
        let h = Number(prev.hours) || 0;
        let m = Number(prev.minutes) || 0;
        let s = Number(prev.seconds) || 0;

        if (h === 0 && m === 0 && s === 0) {
          clearInterval(timerRef.current);
          setTimerRunning(false);
          return prev;
        }

        if (s > 0) {
          s -= 1;
        } else if (m > 0) {
          m -= 1;
          s = 59;
        } else if (h > 0) {
          h -= 1;
          m = 59;
          s = 59;
        }

        return {
          hours: h < 10 ? '0' + h : String(h),
          minutes: m < 10 ? '0' + m : String(m),
          seconds: s < 10 ? '0' + s : String(s),
        };
      });
    }, 1000);
  }

  const handleStart = () => {
    setTimerRunning(true)
    setTimerPaused(false)
    startTimer()
  }

  const handlePause = () => {
    clearInterval(timerRef.current)
    setTimerPaused(true)
  }

  const handleResume = () => {
    setTimerPaused(false)
    startTimer()
  }

  const handleReset = () => {
    clearInterval(timerRef.current)
    setTimerRunning(false)
    setTimerPaused(false)
    setSelectState({
      hours: '00',
      minutes: '00',
      seconds: '00',
    })
  }

  const handleChange = (e, type) => {
    setSelectState({ ...selectState, [type]: e.target.value });
  }

  const { hours, seconds, minutes } = selectState;
  const { hoursState, secondsState, minutesState } = state;

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100">
      <div className="bg-white p-4 rounded shadow w-100" style={{ maxWidth: '500px' }}>
        {
          timerRunning ? (
            <>
              <div className="display-4 text-center fw-bold mb-4">
                {hours}:{minutes}:{seconds}
              </div>
              <div className="d-flex justify-content-center gap-3">
                <button
                  className="btn btn-danger"
                  onClick={handleReset}
                >
                  Reset
                </button>
                {timerPaused ? (
                  <button className="btn btn-success" onClick={handleResume}>Resume</button>
                ) : (
                  <button className="btn btn-warning" onClick={handlePause}>Pause</button>
                )}
              </div>
            </>
          ) : (
            <div>
              <div className="mb-3 d-flex align-items-center gap-2 justify-content-center fs-4">
                <label className="form-label mb-0">Hours</label>
                <select
                  className="form-select"
                  value={hours}
                  onChange={(e) => handleChange(e, 'hours')}
                >
                  {hoursState.map((val, index) => {
                    const newValue = val < 10 ? '0' + val : String(val);
                    return (
                      <option key={index} value={newValue}>{newValue}</option>
                    )
                  })}
                </select>
              </div>

              <div className="mb-3 d-flex align-items-center gap-2 justify-content-center fs-4">
                <label className="form-label mb-0">Minutes</label>
                <select
                  className="form-select"
                  value={minutes}
                  onChange={(e) => handleChange(e, 'minutes')}
                >
                  {minutesState.map((val, index) => {
                    const newValue = val < 10 ? '0' + val : String(val);
                    return (
                      <option key={index} value={newValue}>{newValue}</option>
                    )
                  })}
                </select>
              </div>

              <div className="mb-3 d-flex align-items-center gap-2 justify-content-center fs-4">
                <label className="form-label mb-0">Seconds</label>
                <select
                  className="form-select"
                  value={seconds}
                  onChange={(e) => handleChange(e, 'seconds')}
                >
                  {secondsState.map((val, index) => {
                    const newValue = val < 10 ? '0' + val : String(val);
                    return (
                      <option key={index} value={newValue}>{newValue}</option>
                    )
                  })}
                </select>
              </div>

              <div className="d-grid">
                <button
                  className="btn btn-primary"
                  onClick={handleStart}
                >
                  Start
                </button>
              </div>
            </div>
          )
        }
      </div>
    </div >
  )
}

export default App
