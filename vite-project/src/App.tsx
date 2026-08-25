import { useEffect, useState } from "react";
import Alert from "./components/Alert";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup"

// This mirrors the Pydantic `City` model in the backend.
// TypeScript can't check the server's response at runtime, so it's on us to
// keep the two shapes in sync.
interface City {
  id: number;
  name: string;
}

function App() {
  // State the component owns: the cities we fetched, plus flags for the two
  // things that can happen while waiting on a network call.
  const [cities, setCities] = useState<City[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setLoading] = useState(true);

  // useEffect runs code that reaches outside React (here: a network request).
  // The empty dependency array [] means "run this once, after the first render".
  // Without it, the fetch would re-run on every render and loop forever.
  useEffect(() => {
    fetch("http://localhost:8000/cities")
      .then((res) => {
        // fetch only rejects on network failure, so we check the status ourselves.
        if (!res.ok) throw new Error("Request failed: " + res.status);
        return res.json();
      })
      .then((data: City[]) => setCities(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleSelectItem = (item: string) => {
    console.log(item)
  }
  return(
    <>
      <Alert>
        <p>Here is a list of cities!</p>
      </Alert>
      <div>
        {isLoading && <p>Loading...</p>}
        {error && <p className="text-red-600">{error}</p>}
        {/* ListGroup takes string[], so we pull the name off each city. */}
        <ListGroup
          items={cities.map((city) => city.name)}
          heading="Cities"
          onSelectItem={handleSelectItem}
        />
      </div>
      <Button onClick={() => console.log("Button Clicked")}>Hello</Button>
    </>
  )
}

export default App;
