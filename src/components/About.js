import React, { useState } from "react";

export default function About() {
    const [myStyle, setMyStyle] = useState({
        color: 'white',
        backgroundColor: 'black'
    });

    const [mybtnText, setbtnText] = useState('Enable Light Mode')

    const ChangeStyle = () => {
        if (myStyle.color === 'white') {
            setMyStyle({
                color: 'black',
                backgroundColor: 'white'
            })
            setbtnText('Enable Dark Mode');
        }
        else {
            setMyStyle({
                color: 'white',
                backgroundColor: 'black'
            })

            setbtnText('Enable Light Mode');
        }
    }
    return (
        <>
            <div className="container" style={myStyle}>
                <h1>About us</h1>
                <div className="accordion" id="accordionExample" style={myStyle}>
                    <div className="accordion-item" style={myStyle}>
                        <h2 className="accordion-header">
                            <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne" style={myStyle}>
                                <strong>Our Specialties</strong>
                            </button>
                        </h2>
                        <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                            <div className="accordion-body">
                                We specialize in custom cakes, birthday cakes, wedding cakes, and themed desserts. From rich chocolate cakes to fruity delights, we offer a wide variety to suit every taste.
                            </div>
                        </div>
                    </div>
                    <div className="accordion-item" style={myStyle}>
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo" style={myStyle}>
                                <strong>Quality & Ingredients</strong>
                            </button>
                        </h2>
                        <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                            <div className="accordion-body">
                                We use only premium ingredients including fresh dairy, real fruits, and high-quality chocolate. Every cake is baked fresh daily to ensure the best taste and quality.
                            </div>
                        </div>
                    </div>
                    <div className="accordion-item" style={myStyle}>
                        <h2 className="accordion-header">
                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree" style={myStyle}>
                                <strong>Why Choose Us</strong>
                            </button>
                        </h2>
                        <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                            <div className="accordion-body">
                                Our customers trust us for our consistent quality, timely delivery, and creative designs. We go the extra mile to customize cakes according to your preferences and make every celebration special.
                            </div>
                        </div>
                    </div>
                </div>
                <button type="button" className="btn btn-primary my-3" onClick={ChangeStyle}>{mybtnText}</button>
            </div>
        </>
    )
}