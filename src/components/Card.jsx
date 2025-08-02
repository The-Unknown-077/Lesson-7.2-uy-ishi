import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { remove } from '../redux/features/cardSlice';

const Card = () => {
    const { card } = useSelector(state => state.card);
    const dispatch = useDispatch();

    return (
        <div className="container pb-[30px]">
            <h2 className="font-bold text-[50px] text-center flex justify-center items-center text-indigo-950 mb-[55px]">Fresh new foods are here</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 items-center">
                {card?.map(item => (
                    <div
                        key={item.id}
                        className="bg-white shadow-lg rounded-xl overflow-hidden w-full max-w-sm transition-transform duration-300 hover:scale-[1.02] mb-[20px] mx-auto"
                    >
                        <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                            <h2 className="text-xl font-semibold text-gray-800 mb-2">
                                {item.name.slice(0, 1).toUpperCase() + item.name.slice(1)}
                            </h2>
                            <p className="text-gray-600 text-lg">Price: <span className="font-bold">{item.price} USD</span></p>
                            <p className="text-gray-500 text-sm">Country: {item.country}</p>
                            <p className="text-gray-500 text-sm">Raiting: {item.raiting}</p>
                            <p className="text-sm text-gray-400 mt-1 mb-4">ID: {item.id}</p>
                            <button
                                onClick={() => dispatch(remove(item.id))}
                                className="bg-red-600 duration-300 hover:bg-red-700 cursor-pointer text-white py-[8px] px-[18px] w-full font-bold text-[16px] rounded-[12px] shadow-md"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

    )
}

export default Card