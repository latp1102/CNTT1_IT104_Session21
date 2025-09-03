import React from 'react'

export default function Position() {
  return (
    <div className="relative w-60 h-28 border-4 border-blue-400 bg-blue-300 mt-10">
  <p>Relative parent</p>
  <div className="absolute bottom-0 left-0 bg-blue-600 rounded-2xl">
    <p>Absolute child</p>
  </div>
</div>
  )
}
