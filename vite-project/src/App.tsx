import Alert from "./components/Alert";
import Button from "./components/Button";
import ListGroup from "./components/ListGroup"

function App() {
  // Remember that let is the keyword for a mutable variable
  let items: string[] = [
    'New York',
    'Chicago',
    'SLC'
  ];

  const handleSelectItem = (item: string) => {
    console.log(item)
  }
  return(
    <>
      <Alert>
        <p>Here is a list of cities!</p>
      </Alert>
      <div> 
        <ListGroup items={items} heading="Cities" onSelectItem={handleSelectItem}/> 
      </div>
      <Button onClick={() => console.log("Button Clicked")}>Hello</Button>
    </>
  )
}

export default App;