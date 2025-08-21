import { useState } from "react";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneno, setPhoneno] = useState("");

    const [entries, setEntries] = useState([]);


    const handleClick = (e) => {

        console.log("clicked")
        console.log(name, email, phoneno)

        e.preventDefault();
        const addContacts = { name, email, phoneno };

        setEntries([...entries, addContacts]);
        console.log("All contacts :", entries);

        setEmail("");
        setName("");
        setPhoneno("");


    }

    return (
        <div>
            <h1 className="text-4xl text-center p-4">Contacts :</h1>

            <form onSubmit={handleClick} className="p-2  ">
                <label  >Name :</label>
                <input type="text" className="text-black p-2" value={name} onChange={(e) => {
                    e.preventDefault();
                    setName(e.target.value);
                }} />
                <br />
                <label>Email Id :</label>
                <input type="text" className="text-black p-2" value={email} onChange={(e) => {
                    e.preventDefault();
                    setEmail(e.target.value);
                }} />
                <br />
                <label>Phone no :</label>
                <input type="text" className="text-black p-2" value={phoneno} onChange={(e) => {
                    e.preventDefault();
                    setPhoneno(e.target.value);
                }} />
                <br />

                <button className="bg-red-500 p-4" type="submit">Add</button>
            </form>

            {/* <div className="bg-pink-400 p-4">

                {entries.length > 0 ? (
                    entries.map((item, index) => (
                        <ul key={index} className="bg-blue-200 text-black p-4">
                            <li>Name : {item.name}</li>
                            <li>EmailId : {item.email}</li>
                            <li>Phone no : {item.phoneno}</li>
                        </ul>

                    ))

                ) : (
                    <div>
                        <p>Entries are empty !!</p>
                    </div>
                )}
            </div> */}

            <div className="bg-pink-400 p-4">
                <table className="bg-blue-200 text-black p-4">
                    <tr className="bg-white ">
                        <th className="p-4">Id</th>
                        <th className="p-4">Name</th>
                        <th className="p-4">Email Id</th>
                        <th className="p-4">Phone No</th>
                    </tr>
                    {entries.length > 0 ? (
                        entries.map((item, index) => (
                            <tr className="bg-red-200">
                                <td className=""> {index}</td>
                                <td className="p-4"> {item.name}</td>
                                <td className="p-4">{item.email}</td>
                                <td className="p-4">{item.phoneno}</td>
                            </tr>

                        ))

                    ) : (
                        <div>
                            <p>Entries are empty !!</p>
                        </div>
                    )}

                </table>
            </div>

        </div>
    )
}

export default Register;