'use client'

import axios from 'axios'
import { useEffect, useState } from 'react'

type User = {
    id: number
    name: string
    age: number
    status: boolean
    createdAt: string
}

const API = 'https://to-dos-api.softclub.tj/api/users'

const Status = ({ status }: { status: boolean }) => (
    <span className={`inline-flex items-center gap-2 ${status ? 'text-white' : 'text-[#8f8f8f]'}`}>
        <span className={`size-2 rounded-full border ${status ? 'border-white bg-white' : 'border-[#8f8f8f]'}`} />
        {status ? 'Active' : 'Inactive'}
    </span>
)

const Home = () => {
    const [data, setData] = useState<User[]>([])
    const [load, setload] = useState(true)
    const [save, setSave] = useState(false)

    const [addModal, setAddModal] = useState(false)
    const [infoUser, setInfoUser] = useState<User | null>(null)
    const [patchUser, setPatchUser] = useState<User | null>(null)
    const [editUser, setEditUser] = useState<User | null>(null)

    const [name, setName] = useState('')
    const [age, setAge] = useState('')
    const [status, setStatus] = useState(true)

    async function get() {
        setload(true)
        try {
            const { data } = await axios.get<{ data: User[] }>(`${API}?pageSize=100`)
            setData(data.data)
        } catch (error) {
            console.log(error)
        }
        finally {
            setload(false)
        }
    }

    async function getById(id: number) {
        try {
            const { data } = await axios.get<User>(`${API}/${id}`)
            setInfoUser(data)
        } catch (error) {
            console.log(error)
        }
    }

    async function addUser() {
        setSave(true)
        try {
            await axios.post(API, { name, age: Number(age), status })
            setAddModal(false)
            get()
        } catch (error) {
            console.log(error)
        }
        finally {
            setSave(false)
        }
    }

    async function putUser(id: number) {
        setSave(true)
        try {
            await axios.put(`${API}/${id}`, { name, age: Number(age), status })
            setEditUser(null)
            get()
        } catch (error) {
            console.log(error)
        }
        finally {
            setSave(false)
        }
    }

    async function patchStatus(id: number) {
        setSave(true)
        try {
            await axios.patch(`${API}/${id}/status`, { status })
            setPatchUser(null)
            get()
        } catch (error) {
            console.log(error)
        }
        finally {
            setSave(false)
        }
    }

    async function dltuser(id: number) {
        try {
            await axios.delete(`${API}/${id}`)
            get()
        } catch (error) {
            console.log(error)
        }
    }

    function openAdd() {
        setName('')
        setAge('')
        setStatus(true)
        setAddModal(true)
    }

    function openEdit(user: User) {
        setName(user.name)
        setAge(String(user.age))
        setStatus(user.status)
        setEditUser(user)
    }

    function openPatch(user: User) {
        setStatus(user.status)
        setPatchUser(user)
    }

    useEffect(() => {
        get()
    }, [])

    return (
        <main className="px-6 py-16 font-(family-name:--font-geist-sans)">
            <div className="flex items-end justify-between">
                <h1 className="text-5xl font-medium tracking-tight">Users</h1>
                <button onClick={openAdd} className="cursor-pointer rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-[#ccc] disabled:cursor-default disabled:opacity-40">Add user</button>
            </div>

            <table className={`table mt-10 ${load ? 'opacity-50' : ''}`}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(user => (
                        <tr key={user.id}>
                            <td className="w-24 text-[#8f8f8f] tabular-nums">{user.id}</td>
                            <td className="max-w-100 truncate font-medium">{user.name}</td>
                            <td className="tabular-nums">{user.age}</td>
                            <td><Status status={user.status} /></td>
                            <td>
                                <div className="flex justify-end gap-5">
                                    <button onClick={() => getById(user.id)} className="cursor-pointer text-sm text-[#a1a1a1] hover:text-white">Info</button>
                                    <button onClick={() => openPatch(user)} className="cursor-pointer text-sm text-[#a1a1a1] hover:text-white">Status</button>
                                    <button onClick={() => openEdit(user)} className="cursor-pointer text-sm text-[#a1a1a1] hover:text-white">Edit</button>
                                    <button onClick={() => dltuser(user.id)} className="cursor-pointer text-sm text-[#ff6166] hover:text-[#ff9ea1]">Delete</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {data.length === 0 && (
                        <tr>
                            <td colSpan={5} className="text-[#8f8f8f]">{load ? 'Loading...' : 'No users found'}</td>
                        </tr>
                    )}
                </tbody>
            </table>

            {addModal && (
                <dialog ref={dialog => dialog?.showModal()} onClose={() => setAddModal(false)} aria-labelledby="add-title" className="m-auto w-105 max-w-[90vw] rounded-xl border border-[#333] bg-black p-6 text-[#ededed] backdrop:bg-black/75">
                    <form
                        onSubmit={e => {
                            e.preventDefault()
                            addUser()
                        }}
                        className="space-y-5"
                    >
                        <h2 id="add-title" className="text-xl font-medium">Add user</h2>
                        <label className="block space-y-2 text-sm text-[#a1a1a1]">
                            <span>Name</span>
                            <input value={name} onChange={e => setName(e.target.value)} className="w-full rounded-md border border-[#333] bg-black px-3 py-2 text-white outline-none placeholder:text-[#777] focus:border-white" required minLength={2} maxLength={50} />
                        </label>
                        <label className="block space-y-2 text-sm text-[#a1a1a1]">
                            <span>Age</span>
                            <input value={age} onChange={e => setAge(e.target.value)} className="w-full rounded-md border border-[#333] bg-black px-3 py-2 text-white outline-none placeholder:text-[#777] focus:border-white" type="number" required min={1} max={120} />
                        </label>
                        <label className="flex items-center gap-3 text-sm">
                            <input checked={status} onChange={e => setStatus(e.target.checked)} type="checkbox" className="size-4 accent-white" />
                            Active
                        </label>
                        <div className="flex justify-end gap-3 pt-2">
                            <button type="button" onClick={() => setAddModal(false)} className="cursor-pointer rounded-md border border-[#333] px-4 py-2 text-sm hover:border-white disabled:cursor-default disabled:opacity-40 disabled:hover:border-[#333]">Cancel</button>
                            <button disabled={save} className="cursor-pointer rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-[#ccc] disabled:cursor-default disabled:opacity-40">Add user</button>
                        </div>
                    </form>
                </dialog>
            )}

            {infoUser && (
                <dialog ref={dialog => dialog?.showModal()} onClose={() => setInfoUser(null)} aria-labelledby="info-title" className="m-auto w-105 max-w-[90vw] rounded-xl border border-[#333] bg-black p-6 text-[#ededed] backdrop:bg-black/75">
                    <h2 id="info-title" className="text-xl font-medium wrap-break-word">{infoUser.name}</h2>
                    <dl className="my-6 grid grid-cols-[100px_1fr] gap-y-3 text-sm">
                        <dt className="text-[#8f8f8f]">ID</dt>
                        <dd>{infoUser.id}</dd>
                        <dt className="text-[#8f8f8f]">Age</dt>
                        <dd>{infoUser.age}</dd>
                        <dt className="text-[#8f8f8f]">Status</dt>
                        <dd><Status status={infoUser.status} /></dd>
                        <dt className="text-[#8f8f8f]">Created</dt>
                        <dd>{new Date(infoUser.createdAt).toLocaleString('en-GB')}</dd>
                    </dl>
                    <div className="flex justify-end">
                        <button onClick={() => setInfoUser(null)} className="cursor-pointer rounded-md border border-[#333] px-4 py-2 text-sm hover:border-white disabled:cursor-default disabled:opacity-40 disabled:hover:border-[#333]">Close</button>
                    </div>
                </dialog>
            )}

            {patchUser && (
                <dialog ref={dialog => dialog?.showModal()} onClose={() => setPatchUser(null)} aria-labelledby="patch-title" className="m-auto w-105 max-w-[90vw] rounded-xl border border-[#333] bg-black p-6 text-[#ededed] backdrop:bg-black/75">
                    <form
                        onSubmit={e => {
                            e.preventDefault()
                            patchStatus(patchUser.id)
                        }}
                        className="space-y-5"
                    >
                        <h2 id="patch-title" className="text-xl font-medium">Change status</h2>
                        <p className="text-sm wrap-break-word text-[#a1a1a1]">{patchUser.name}</p>
                        <label className="flex items-center gap-3 text-sm">
                            <input checked={status} onChange={() => setStatus(true)} type="radio" name="status" className="size-4 accent-white" />
                            Active
                        </label>
                        <label className="flex items-center gap-3 text-sm">
                            <input checked={!status} onChange={() => setStatus(false)} type="radio" name="status" className="size-4 accent-white" />
                            Inactive
                        </label>
                        <div className="flex justify-end gap-3 pt-2">
                            <button type="button" onClick={() => setPatchUser(null)} className="cursor-pointer rounded-md border border-[#333] px-4 py-2 text-sm hover:border-white disabled:cursor-default disabled:opacity-40 disabled:hover:border-[#333]">Cancel</button>
                            <button disabled={save} className="cursor-pointer rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-[#ccc] disabled:cursor-default disabled:opacity-40">Save status</button>
                        </div>
                    </form>
                </dialog>
            )}

            {editUser && (
                <dialog ref={dialog => dialog?.showModal()} onClose={() => setEditUser(null)} aria-labelledby="edit-title" className="m-auto w-105 max-w-[90vw] rounded-xl border border-[#333] bg-black p-6 text-[#ededed] backdrop:bg-black/75">
                    <form
                        onSubmit={e => {
                            e.preventDefault()
                            putUser(editUser.id)
                        }}
                        className="space-y-5"
                    >
                        <h2 id="edit-title" className="text-xl font-medium">Edit user</h2>
                        <label className="block space-y-2 text-sm text-[#a1a1a1]">
                            <span>Name</span>
                            <input value={name} onChange={e => setName(e.target.value)} className="w-full rounded-md border border-[#333] bg-black px-3 py-2 text-white outline-none placeholder:text-[#777] focus:border-white" required minLength={2} maxLength={50} />
                        </label>
                        <label className="block space-y-2 text-sm text-[#a1a1a1]">
                            <span>Age</span>
                            <input value={age} onChange={e => setAge(e.target.value)} className="w-full rounded-md border border-[#333] bg-black px-3 py-2 text-white outline-none placeholder:text-[#777] focus:border-white" type="number" required min={1} max={120} />
                        </label>
                        <label className="flex items-center gap-3 text-sm">
                            <input checked={status} onChange={e => setStatus(e.target.checked)} type="checkbox" className="size-4 accent-white" />
                            Active
                        </label>
                        <div className="flex justify-end gap-3 pt-2">
                            <button type="button" onClick={() => setEditUser(null)} className="cursor-pointer rounded-md border border-[#333] px-4 py-2 text-sm hover:border-white disabled:cursor-default disabled:opacity-40 disabled:hover:border-[#333]">Cancel</button>
                            <button disabled={save} className="cursor-pointer rounded-md bg-white px-4 py-2 text-sm font-medium text-black hover:bg-[#ccc] disabled:cursor-default disabled:opacity-40">Save changes</button>
                        </div>
                    </form>
                </dialog>
            )}
        </main>
    )
}

export default Home
