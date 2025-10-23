import React from 'react'
import style from '@/styles/loader.module.css'

// this only works on the first load of the page
// it does not work on navigation between pages
// for that we need to use a different approach the loading.tsx per page approach
export default function LoadingPlaceholder() {
  return (
    <div className="flex-1 p-6 w-full flex justify-center">
      <span className={style.loader}></span>
    </div>
  )
}

