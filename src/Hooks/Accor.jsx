import React, { useState } from 'react'

function Accor() {
    const [toggle, setToggle] = useState(false)
        const [index, setIndex] = useState(null)
console.log("index", index)
    let data = [
        {
            id: 1,
            ques: "What is Html?",
            ans: "HTML stands for Hyper Text Markup Language. It is used to design web pages using markup language. HTML is the combination of Hypertext and Markup language. Hypertext defines the link between the web pages. A markup language is used to define the text document within tag which defines the structure of web pages."
        },
        {
            id: 2,
            ques: "What is Css?",
            ans: "CSS stands for Cascading Style Sheets. It is used to define the style and layout of web pages. CSS is used to control the presentation of HTML elements."
        },
        {
            id: 3,
            ques: "What is Javascript?",
            ans: "JavaScript is a programming language that is used to create dynamic and interactive web pages. It is a client-side scripting language that runs in the browser."
        },
    ]

    return (
        <div>

            <h1>Accordion</h1>


            <div className="container">
                <div className="row justify-content-center">
                    {
                        data.map((item, i) => {
                            return (
                                <div className="col-md-8" key={i}>
                                    <div className="">
                                        <div className="d-flex justify-content-between align-items-center bg-light p-3 mb-2">
                                            <h4>{item.ques}</h4>
                                            <h4 onClick={() => {setToggle(!toggle); setIndex(i) }}>{toggle ? '-' : '+'}</h4>
                                        </div>
{
    toggle && index === i && <p>{item.ans}</p>
}
                                       
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>




        </div>
    )
}

export default Accor