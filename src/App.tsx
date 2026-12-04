/* import { useEffect, useState } from 'react' */
import { Route, Routes } from 'react-router-dom'
/* import ItemsPage from './pages/ItemsPage'*/

export default function App() {
  /* const [inventory, setInventory] = useState<InventoryItemData[] | null>(null)
  const [error, setError] = useState(false) */

  /* useEffect(() => {
    fetch('/data/inventory.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load')
        return res.json()
      })
      .then((data: { inventory: InventoryItemData[] }) => setInventory(data.inventory))
      .catch(() => setError(true))
  }, []) */


  return (
    <> 
      <header id="top">
      </header>
      <div className="top-space"></div>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>John Ficek personal site</h1>
            </>
          }
        />
        {/* <Route path="/:itemName" element={<ItemsPage inventory={inventory} />} /> */}
      </Routes>

      <footer className="footer">
        <small>&copy; John Ficek</small>
      </footer>
    </>
  )
}

