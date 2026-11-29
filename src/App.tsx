import { useQuery } from '@tanstack/react-query'
import './App.css'

function App() {

  const {data} = useQuery({
    queryKey: ["todos"],
    queryFn: () => getTodos    
  })  
  
  const getTodos = async() => {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos')
    return await response.json()
  }
  
  return (
    <>
      <div>{JSON.stringify(data)}</div>
    </>
  )
}

export default App
