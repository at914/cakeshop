import React from 'react'
import '../style/HeroCard.scss'
import heroImg from '../assets/hero.jpg'

function HeroCard() {
    return (
        <div>
            <div className='cp-hero cp-hero--default'>
                <div className='cp-hero__content-wrap'>
                    <div className='cp-hero__content'>
                        <img src='' className='cp-hero__center-logo' alt="Center Logo" />
                        <div className='cp-hero__center-nci-wrap'>
                            <img src='' className='cp-hero__nci-logo' alt="NCI Logo" />
                            <div className='cp-hero__nci-text'></div>
                        </div>
                        <div className='cp-hero__department'></div>
                        <h1 className='cp-hero__title'>Welcome to the Cake Shop</h1>
                        <div className='cp-hero__subheading'></div>
                        <p className='cp-hero__description'>Freshly baked and made with love!</p>
                        <div className='cp-hero__buttons'>
                            <button className='btn btn-primary '>Contact us for orders</button>
                            <button className='btn btn-primary '>Feedback</button>
                        </div>
                    </div>
                </div>
                <div className='cp-hero__image-wrap'>
                    <img className="cp-hero__image" src={heroImg} alt='cancer care' />
                </div>
            </div>
        </div>
    )
}

export default HeroCard