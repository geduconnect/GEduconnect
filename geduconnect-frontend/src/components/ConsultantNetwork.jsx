import React, { useState, useEffect } from 'react'
import consultantimg from '../assets/conultnet.jpg'
import consultantimage1 from '../assets/5506629.png'
import consultantimage2 from '../assets/1283342.png'
import consultantimage3 from '../assets/7818269.png'
import consultantimage4 from '../assets/9422980.png'
import consultantimage5 from '../assets/11813278.png'

export const ConsultantNetwork = () => {

    const duration = 5000;
    const countersData = [
        { label: "Students Enrolled", target: 100000 },
        { label: "Alumni Network", target: 60000 },
        { label: "Years of Experience", target: 17 },
        { label: "Consultant Network", target: 5000 },
        { label: "Centres", target: 1000 },
        { label: "Universities Partners", target: 25 },
        { label: "Publications", target: 10 },
    ];
    const [counters, setCounters] = useState(
        countersData.map(() => ({ value: 0, animate: false }))
    );

    useEffect(() => {
        const intervals = countersData.map((counter, index) => {
            const incrementAmount = counter.target / (duration / 100); // Calculate increment per interval
            return setInterval(() => {
                setCounters((prevCounters) => {
                    const newCounters = [...prevCounters];
                    if (newCounters[index].value < counter.target) {
                        newCounters[index].value = Math.min(newCounters[index].value + incrementAmount, counter.target);
                        newCounters[index].animate = true;
                    }
                    return newCounters;
                });

                // Stop animation after each step
                setTimeout(() => {
                    setCounters((prevCounters) => {
                        const newCounters = [...prevCounters];
                        newCounters[index].animate = false;
                        return newCounters;
                    });
                }, 300); // Animation duration (matches the CSS transition)
            }, 100); // Update every 100ms
        });

        // Clear intervals when component unmounts
        return () => {
            intervals.forEach(clearInterval);
        };
    }, []);

    return (
        <>
            <div className="main-container">

                <div className="inner-hero" data-aos="fade-in" data-duration="0">
                    <div className="inner-hero-left adminsion-hero-left">
                        <h1 className="hero-title-txt">Consultant  <span className="highlighter">Network</span>
                        </h1>
                        <div className="comm-para">

                            <p>A consultant network is a collaborative ecosystem of independent consultants and consulting firms that come together to provide specialized expertise, share resources, and enhance service offerings across various industries. This network can take many forms, including formal partnerships, informal alliances, or online platforms where consultants can connect, collaborate, and share knowledge.</p>
                        </div>
                    </div>

                    <div className="inner-hero-right">
                        <img src={consultantimg} alt="" />
                    </div>
                </div>
            </div>
            <div className="publications-container">
                <div className="section-header ">
                    <h3>Features of a Consultant Network</h3>
                    <p>We are offering the manpower to meet your needs.</p>
                </div>
                <div className="publications-cont">
                    <div className="pub-container">
                        <div className="publications-card" >

                            <div className="pub-img" >
                                <img src={consultantimage1} alt='publications Image' />
                            </div>

                            <h3 alt="Service Title">Diverse Expertise</h3>
                        </div >

                        <div className="publications-card" >
                            <div className="pub-img" >
                                <img src={consultantimage2} alt='publications Image' />
                            </div>

                            <h3 alt="Service Title">Collaboration Opportunities</h3>
                        </div>

                        <div className="publications-card" >
                            <div className="pub-img" >
                                <img src={consultantimage3} alt='publications Image' />
                            </div>

                            <h3 alt="Service Title">Knowledge Sharing</h3>
                        </div>

                        <div className="publications-card" >
                            <div className="pub-img" >
                                <img src={consultantimage4} alt='publications Image' />
                            </div>

                            <h3 alt="Service Title">Access to Resources</h3>
                        </div>

                        <div className="publications-card" >
                            <div className="pub-img" >
                                <img src={consultantimage5} alt='publications Image' />
                            </div>

                            <h3 alt="Service Title">Client Referrals</h3>
                        </div>


                    </div>
                </div>

            </div >
            {/* <div className='banner'>

                <div className="multi-counter-container">
                    {countersData.map((counter, index) => (
                        <div key={index} className="counter-box">
                            <div className={`counter ${counters[index].animate ? 'animate' : ''}`}>
                                {Math.floor(counters[index].value)}+
                            </div>
                            <div className="label">{counter.label}</div>

                        </div>
                    ))}
                </div>


            </div> */}

        </>


    )
}
