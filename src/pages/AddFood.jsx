import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { add } from '../redux/features/cardSlice';
import { useDispatch } from 'react-redux';

const AddFood = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [country, setCountry] = useState("");
    const [raiting, setRaiting] = useState("");


    const handleSubmit = (e) => {
        e.preventDefault();

        const newUser = {
            id: Date.now().toString(),
            name,
            price,
            country,
            raiting,

        };

        dispatch(add(newUser));

        setName("")
        setPrice("")
        setCountry("")
        setRaiting("")

        navigate("/")

    };

    return (
        <div className="bg-[#FFFAFA] w-full h-screen">
            <div className="w-[500px]  mx-auto bg-white p-6 rounded-xl shadow-2xl mt-10 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <h2 className="text-2xl font-bold mb-4 text-center">Add New Food</h2>
                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block mb-1 font-medium">Name:</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full border px-3 py-2 rounded-lg"
                            placeholder="Enter foods name..."
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Price:</label>
                        <input
                            type="text"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className="w-full border px-3 py-2 rounded-lg"
                            placeholder="Enter foods price..."
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Country:</label>
                        <input
                            type="tel"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className="w-full border px-3 py-2 rounded-lg"
                            placeholder="Enter foods country..."
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-1 font-medium">Raiting:</label>
                        <input
                            type="number"
                            value={raiting}
                            min={1}
                            max={10}
                            onChange={(e) => setRaiting(e.target.value)}
                            className="w-full border px-3 py-2 rounded-lg"
                            placeholder="Enter raiting..."
                            required
                        />
                    </div>

                    <div className="flex justify-between items-center gap-[3px]">
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                            disabled={!name || !price || !country || !raiting}
                        >
                            Add
                        </button>
                        <button
                            type="button"
                            className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                            onClick={() => navigate('/')}
                        >
                            Go back
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AddFood