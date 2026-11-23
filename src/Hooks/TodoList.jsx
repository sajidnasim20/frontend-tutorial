import { useState } from "react";

const TodoList = () => {
    const [addItem, setAddItem] = useState("")
    const [list, setList] = useState(["HTML", "CSS", "JAVASCRIPT", "React"])
    function handleAddItem(e) {
        e.preventDefault()
        console.log('====================================');
        console.log(addItem);
        console.log('====================================');
        setList([...list, addItem])

    }
    function handleDeleteData(index) {
        console.log('====================================');
        console.log("user Click", index);
        console.log('====================================');
        let del = list.filter((item, ind) => {
            console.log("list", ind);
            return index !== ind
        })

        setList(del)
    }
    return (
        <div className="container py-5">
            <div className="row justify-content-center">
                <div className="col-md-7 col-lg-6">

                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">

                            <h2 className="text-center fw-bold mb-4">
                                Todo List
                            </h2>

                            <div className="row g-2 align-items-end">
                                <div className="col-9">
                                    <label htmlFor="addItem" className="form-label fw-semibold">
                                        Add Item
                                    </label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="addItem"
                                        placeholder="Enter your task..."
                                        onChange={(e) => setAddItem(e.target.value)}
                                        value={addItem}
                                    />
                                </div>

                                <div className="col-3">
                                    <button className="btn btn-primary w-100" onClick={handleAddItem}>
                                        Add
                                    </button>
                                </div>
                            </div>

                            <hr className="my-4" />

                            <h5 className="fw-semibold mb-3">
                                My Tasks
                            </h5>
                            <table className="table table-bordered ">
                                <tr>
                                    <td>Sl No</td>
                                    <td>Item</td>
                                    <td>Action</td>
                                </tr>

                                {
                                    list.map((item, i) => {
                                        return (
                                            <tr>
                                                <td>{i + 1}</td>
                                                <td>{item}</td>
                                                <td>
                                                    <button className="btn btn-danger" onClick={() => handleDeleteData(i)}>Delete</button>
                                                    <button className="btn btn-success ms-1">Edit</button>
                                                </td>
                                            </tr>
                                        )
                                    })
                                }
                            </table>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default TodoList;
