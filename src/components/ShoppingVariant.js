import React, { useState, useEffect } from "react";
import "../style/ShoppingVariant.scss";
import data from "../data/data.json";
import { useDispatch, useSelector } from "react-redux";
import { ordered } from "../feature/cake/cakeSlice.js";
import store from "../app/store.js";


function ShoppingVariant() {
    const [activeId, setActiveId] = useState("1");
    const dispatch = useDispatch();
    const cakeState = useSelector((state) => state.cake);

    useEffect(() => {
        console.log("Initial State:", store.getState());
        const unsubscribe = store.subscribe(() => {
            console.log("Updated State:", store.getState());
        });

        //Dispatch actions
        store.dispatch(ordered());

        // cleanup
        return () => unsubscribe();

    }, []);

    const header = data.header;
    const sidebar = data.sidebar;
    const cakeData = data.cakeData;

    const selectedItem = cakeData.find(item => item.id === activeId);

    return (
        <div className="click-to-view pt-5">
            <div className="cp-click-to-view">

                {/*Header */}
                <div className="cp-click-to-view__body">
                    <h3 className="cp-click-to-view__title">
                        {header.headingtitle}
                    </h3>
                    <p className="cp-click-to-view__description">
                        {header.headingdescription}
                    </p>
                </div>

                <div className="wrapper">

                    {/*Sidebar */}
                    <div className="sidebar">
                        <div className="sidebar-header">
                            <span>ALL CAKES</span>
                            <span>{sidebar.length}</span>
                        </div>

                        <div className="sidebar-list">
                            {sidebar.map((item) => (
                                <div
                                    key={item.id}
                                    className={`sidebar-item ${activeId === item.id ? "active" : ""
                                        }`}
                                    onClick={() => setActiveId(item.id)}
                                >
                                    {item.title}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Dynamic Content */}
                    <div className="content">
                        {selectedItem && (
                            <>
                                <h1>{selectedItem.title}</h1>
                                <p>{selectedItem.desc}</p>
                                <h3>Price: {selectedItem.price}</h3>
                                <p>Weight: {selectedItem.weight}</p>
                                <p>Flavor: {selectedItem.flavor}</p>
                                <p>cakestock: {selectedItem.cakestock}</p>
                                <div className="actions">
                                    <button className="btn btn-primary" onClick={() => dispatch(ordered())}>Add to Cart {cakeState.numOfCakes}</button>
                                </div>
                            </>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
export default ShoppingVariant;