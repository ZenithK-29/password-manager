import React from 'react'
import { useRef, useState, useEffect } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setPasswordArray] = useState([])

    const getPassword = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        console.log(passwords)
        setPasswordArray(passwords)
    }


    useEffect(() => {
        getPassword()
    }, [])


    const showPassword = () => {
        alert("Show the password")
        if (ref.current.src.includes("icons/eyecross.png")) {
            passwordRef.current.type = "password"
            ref.current.src = "icons/eye.png"
        }

        else {
            ref.current.src = "icons/eyecross.png"
            passwordRef.current.type = "text"
        }

    }

    const savePassword = async () => {

        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

            await fetch("http://localhost:3000/", {
                method: 'DELETE', // Specify the method
                headers: {
                    'Content-Type': 'application/json', // Inform the server of the content type
                },
                body: JSON.stringify({ id: form.id}), // Convert the JavaScript object to a JSON string
            })

            setPasswordArray([...passwordArray, {...form, id: uuidv4()}])
            // localStorage.setItem("passwords", JSON.stringify([...passwordArray, {...form, id: uuidv4()}]))
            await fetch("http://localhost:3000/", {
                method: 'POST', // Specify the method
                headers: {
                    'Content-Type': 'application/json' // Inform the server of the content type
                },
                body: JSON.stringify({...form, id: uuidv4()}), // Convert the JavaScript object to a JSON string
            })
            console.log([...passwordArray, form])
            setform({ site: "", username: "", password: "" })
            toast('Password saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",

            })
        }

        else {
            toast('Password not saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",

            })
        }
    }

    const deletePassword = async (id) => {
        console.log("deleting entry with id of: ", id)
        let c = confirm("Do you want to delete this entry")
        if (c) {
            toast('Deleted successfully!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",

            })
            setPasswordArray(passwordArray.filter(item => item.id != id))
            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            let res = await fetch("http://localhost:3000/", {
                method: 'DELETE', // Specify the method
                headers: {
                    'Content-Type': 'application/json', // Inform the server of the content type
                },
                body: JSON.stringify({ id}), // Convert the JavaScript object to a JSON string
            })
        }
    }

    const editPassword = (id) => {

        console.log("Editing entry with id of: ", id)
        setform({...passwordArray.filter(i => i.id == id)[0], id:id})
        setPasswordArray(passwordArray.filter(item => item.id != id))
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })

    }

    const copyText = (params) => {
        toast('🦄 Copied to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",

        });
        navigator.clipboard.writeText(params)
    }




    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition="Bounce"
            />

            <div className="absolute inset-0 -z-10 h-full w-full bg-green-50 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]">
                <div className="absolute left-0 right-0 Top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]">
                </div>
            </div>

            <div className="md:container md:px-40 md:py-16 md:mx-auto p-3 min-h-[88.2vh]">
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-green-500'>&lt;</span>
                    Pass
                    <span className='text-green-500'>OP/ &gt;</span>
                </h1>
                <p className='text-green-900 text-lg text-center'>Your own passowrd Manager</p>
                <div className='text-black flex flex-col p-4 gap-8 items-center'>
                    <input value={form.site} onChange={handleChange} placeholder='Enter site URL' className='bg-white rounded-full border border-green-500 w-full px-3 py-1' type="text" name="site" id="site" />

                    <div className='flex flex-col md:flex-row w-full gap-8'>
                        <input value={form.username} onChange={handleChange} placeholder='Enter username' className='bg-white rounded-full border border-green-500 w-full px-3 py-1' type="text" name="username" id="username" />

                        <div className="relative ">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter password' className='bg-white rounded-full border border-green-500 w-full px-3 py-1' type="password" name="password" id="password" />
                            <span className='absolute right-[5px] top-[7px] cursor-pointer' onClick={showPassword}>
                                <img ref={ref} className="" src="icons/eye.png" alt="eyehjagj" width={20} />
                            </span>

                        </div>
                    </div>


                    <button onClick={savePassword} className='flex items-center gap-2 justify-center bg-green-400 hover:bg-green-300 rounded-full px-8 py-2 w-fit'>
                        <lord-icon
                            src="https://cdn.lordicon.com/jgnvfzqg.json"
                            trigger="hover"
                        >
                        </lord-icon>Save</button>
                </div>

                <div className="password">
                    <h2 className='font-bold text-2xl py-4'>Your passwords</h2>
                    {passwordArray.length === 0 && <div>Nothing to show</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full rounded-lg overflow-hidden mb-10">
                        <thead className='bg-green-800 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className='py-2 border  border-white text-center '>
                                        <div className='flex items-center justify-center'>

                                            <a href={item.site} target='_blank'><span>{item.site}</span></a>
                                            <div className='lordiconcopy cursor-pointer size-7' onClick={() => copyText(item.site)}>
                                                <lord-icon
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "4px", "paddingLeft": "4px" }}
                                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                                    trigger="hover" >
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='py-2 border border-white text-center'>

                                        <div className='flex items-center justify-center'>
                                            <span>{item.username}</span>
                                            <div className='lordiconcopy cursor-pointer size-7' onClick={() => copyText(item.username)}>
                                                <lord-icon
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "4px", "paddingLeft": "4px" }}
                                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                                    trigger="hover" >
                                                </lord-icon>
                                            </div>
                                        </div>

                                    </td>
                                    <td className='py-2 border border-white text-center'>
                                        <div className='flex items-center justify-center'>
                                            <span>{"*".repeat(item.password.length)}</span>
                                            <div className='lordiconcopy cursor-pointer size-7' onClick={() => copyText(item.password)}>
                                                <lord-icon
                                                    style={{ "width": "25px", "height": "25px", "paddingTop": "4px", "paddingLeft": "4px" }}
                                                    src="https://cdn.lordicon.com/iykgtsbt.json"
                                                    trigger="hover" >
                                                </lord-icon>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='py-2 border border-white text-center'>
                                        <span className='cursor-pointer mx-2' onClick={() => { editPassword(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/gwlusjdu.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon>
                                        </span>
                                        <span className='cursor-pointer mx-2' onClick={() => { deletePassword(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/skkahier.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon>
                                        </span>

                                    </td>
                                </tr>

                            })}
                        </tbody>
                    </table>}
                </div>
            </div>

        </>
    )
}

export default Manager
