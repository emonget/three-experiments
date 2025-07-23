import './App.css'
import { CanyonPatched, CanyonRefactored } from './canyon-demo/CanyonDemo'

function App() {
  // Read the 'version' query parameter from the URL
  const searchParams = new URLSearchParams(window.location.search);
  const version = searchParams.get('version');

  // Conditionally select the component to render.
  // Defaults to CanyonPatched if the query param is not 'refactored'.
  const CanyonComponent = version === 'refactored' ? CanyonRefactored : CanyonPatched;

  return (
    <>
      <CanyonComponent />
    </>
  )
}

export default App
