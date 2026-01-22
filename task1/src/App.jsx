import { useState } from 'react'
import data from './data.json'
import './App.css'

function App() {
  const [activeId, setActiveId] = useState(null)

  const handleClick = (id) => {
    setActiveId(activeId === id ? null : id)
  }

  return (
    <>
      <p className="text-2xl font-semibold mb-4 text-center p-5">Task1 - Data</p>

      <div className='mb-10'>
        {data.map((cat) => (
        <div key={cat.categoryId} className="py-1 mx-auto w-3xl  px-10">
          <h3 onClick={() => handleClick(cat.categoryId)} className="cursor-pointer bg-gray-200  p-2 rounded">
            {cat.name}
          </h3>
          {activeId === cat.categoryId && (<ul className="ml-4 b mt-2 list-decimal">
              {cat.subCategories.map((sub) => (<li key={sub.categoryId}>{sub.name}</li>))}
            </ul>)}
        </div>
        ))}
      </div>
    </>
  )
}

export default App
