"use client"
import { useEffect, useRef, useState } from "react"
import { useDeepResearchStore } from "@/store/deepResearch"

function ResearchTimer() {
  const { report, isCompleted, activities } = useDeepResearchStore()
  const [elapsedTime, setElapsedTime] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)
  const startTimeRef = useRef<number | null>(null)

  // Start timer at first activity, stop at report
  useEffect(() => {
    if (activities.length > 0 && startTimeRef.current === null) {
      startTimeRef.current = Date.now()
      timerRef.current = setInterval(() => {
        setElapsedTime(Date.now() - (startTimeRef.current || 0))
      }, 100)
    }
    if (report && report.length > 0 && timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [activities.length, report])

  if (activities.length <= 0) return null

  const seconds = Math.floor(elapsedTime / 1000)
  const milliseconds = elapsedTime % 1000

  return (
    <div>
      Time elapsed: {seconds > 60 ? `${Math.floor(seconds / 60)}m ${seconds % 60 > 0 ? `${(seconds % 60).toString().padStart(2, '0')}s` : ''}` : `${seconds}.${milliseconds.toString().padStart(3, '0')}s`}
    </div>
  )
}
export default ResearchTimer