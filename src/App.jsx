
import About from "./About";
import Home from "./Home";
import Navbar from "./Navbar";
import Contact from "./Contact";
import Properties from "./Properties";
import State from "./Hooks/State";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Service from "./Serive";
import Gallery from "./Gallery";
import TodoList from "./Hooks/TodoList";
import Effect from "./Hooks/Effect";
import "./App.css"
import { userContent } from "./UserContent";
import UseRef from "./Hooks/UseRef";
function App() {
    let name = "React Tutorial";
    let duration = "5 Months";
    return (
        <>
            {/* 
        <h1 style={{ color: 'blue' ,backgroundColor: 'red'}}>This is App Compoenets {2+2} </h1>
        <h1>Hello </h1>
       
        <About /> */}
            <BrowserRouter>
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home></Home>} ></Route>
                    <Route path="/about" element={
                        
                        <userContent.Provider value={duration}>
                        <About data={name}></About>
                    </userContent.Provider>
                    
                    } 
                        
                        
                        
                        
                        ></Route>
                    <Route path="/contact" element={<Contact></Contact>} ></Route>
                    <Route path="/properties" element={
                        <Properties data={name} duration={duration} />}
                        
                        
                        
                        ></Route>
                    <Route path="/usestate" element={<State></State>} ></Route>
                    <Route path="/service" element={<Service />} ></Route>
                    <Route path="/gallery" element={<Gallery />} ></Route>
                    <Route path="/todo-list" element={<TodoList />} ></Route>
                    <Route path="/useeffect" element={<Effect />} ></Route>
                    <Route path="/useref" element={<UseRef />} ></Route>

                </Routes>
            </BrowserRouter>
        </>


    )
}


export default App;


//Home > App > main >index.html



