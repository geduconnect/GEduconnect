import React from 'react'
import erpandcrmimg from "../assets/banner-1.png"
import erpimage from "../assets/erp.jpeg"
import crmimage from "../assets/crm.webp"
import collaborateimg from "../assets/collaborate.png"
import iconimage from "../assets/cloud.png"
import collab1 from "../assets/laptop.png"
import collab2 from "../assets/diamond.png"
import collab3 from "../assets/right-arrow.png"
export const ERPandCRM = () => {
    return (
        <>

            <div className="main-container">

                <div className="inner-hero" data-aos="fade-in" data-duration="0">
                    <div className="inner-hero-left adminsion-hero-left">
                        <h1 className="hero-title-txt">Customer Relationship Management & Enterprise Resource Planning
                        </h1>
                        <div className="comm-para">


                            <p>We’re focused on changing the way people do work.
                                Do you want in on the action?</p>
                        </div>
                    </div>

                    <div className="inner-hero-right">
                        <img src={erpandcrmimg} alt="" />
                    </div>
                </div>
            </div>
            <div className="comm-section admsn-step-main-div">
                <div className="container-small">
                    <div className="adm-proc-steps-wrap">
                        <div className="adm-proc-steps">
                            <div className="adm-proc-step-left" data-aos="fade-right" data-duration="0">
                                <h3 className="adm-step-title">Enterprise Resource Planning</h3>
                                <div className="comm-para">
                                    <p>
                                        ERP (Enterprise Resource Planning) is a type of software that organizations use to manage and integrate the essential parts of their business operations. It centralizes data from different departments like finance, human resources, supply chain, manufacturing, sales, and customer service into one unified system. This allows businesses to streamline processes, improve efficiency, and make informed, real-time decisions based on accurate data.</p>
                                    <p>An ERP system provides a holistic view of business operations by automating tasks, reducing manual work, and ensuring that information flows seamlessly between departments. For example, a company can track the status of inventory, manage payroll, process customer orders, and monitor financials all within a single platform.</p>
                                </div>
                            </div>

                            <div className="adm-proc-step-left" data-aos="fade-left" data-duration="0">
                                <div className="adm-img"><img src={erpimage} alt="" /></div>
                            </div>
                        </div>
                    </div>
                    <div className="adm-proc-steps">
                        <div className="adm-proc-step-right" data-aos="fade-left" data-duration="200">
                            <h3 className="adm-step-title">Customer Relationship Management</h3>
                            <div className="comm-para">
                                <p>CRM (Customer Relationship Management) is a technology and strategy that organizations use to manage interactions and relationships with current and potential customers. The primary goal of CRM systems is to improve business relationships, enhance customer satisfaction, and drive sales growth.</p>
                                <p>CRM systems are essential tools for businesses looking to enhance their customer relationships, streamline processes, and drive growth. By leveraging CRM technology, organizations can better understand their customers, anticipate their needs, and deliver exceptional experiences that lead to long-term success.</p>
                            </div>
                        </div>

                        <div className="adm-proc-step-right" data-aos="fade-right" data-duration="200">
                            <div className="adm-img"><img src={crmimage} alt="" /></div>
                        </div>
                    </div>
                </div>
            </div>
            <section className="choose-section">
                <div
                    className="pattern-layer-one"
                    style={{ backgroundImage: "url(../assets/pattern-4.png)" }}
                ></div>
                <div
                    className="pattern-layer-two"
                    style={{ backgroundImage: "url(../assets/pattern-5.png)" }}
                ></div>
                <div className="auto-container">
                    <div className="section-header ">
                        <h3>Why Choose Our ERP & CRM?</h3>
                        <p>
                            We are offering the ERP's AND CRM's to meet your needs.

                        </p>
                    </div>

                    <div className="row clearfix why-us-row">
                        <div className="featured-block">
                            <div
                                className="inner-box wow fadeInLeft animated"
                                data-wow-delay="0ms"
                                data-wow-duration="1500ms"
                                style={{
                                    visibility: "visible",
                                    animationDuration: "1500ms",
                                    animationDelay: "0ms",
                                    animationName: "fadeInLeft",
                                }}
                            >
                                <div className="why-icon-box">
                                    <img src={iconimage} alt="" />
                                </div>
                                <h5>
                                    <a href="#">Cloud Compatibility</a>
                                </h5>
                                <div className="text">
                                    Business growth. The process of improving some measure of an
                                </div>
                            </div>
                        </div>

                        <div className="featured-block">
                            <div
                                className="inner-box wow fadeInLeft animated"
                                data-wow-delay="150ms"
                                data-wow-duration="1500ms"
                                style={{
                                    visibility: "visible",
                                    animationDuration: "1500ms",
                                    animationDelay: "150ms",
                                    animationName: "fadeInLeft",
                                }}
                            >
                                <div className="why-icon-box" style={{ background: "orange" }}>
                                    <img src={iconimage} alt="" />
                                </div>
                                <h5>
                                    <a href="#">Real Insight</a>
                                </h5>
                                <div className="text">
                                    Business growth. The process of improving some measure of an
                                </div>
                            </div>
                        </div>

                        <div className="featured-block">
                            <div
                                className="inner-box wow fadeInRight animated"
                                data-wow-delay="150ms"
                                data-wow-duration="1500ms"
                                style={{
                                    visibility: "visible",
                                    animationDuration: "1500ms",
                                    animationDelay: "150ms",
                                    animationName: "fadeInRight",
                                }}
                            >
                                <div className="why-icon-box">
                                    <img src={iconimage} alt="" />
                                </div>
                                <h5>
                                    <a href="#">Open Source</a>
                                </h5>
                                <div className="text">
                                    Business growth. The process of improving some measure of an
                                </div>
                            </div>
                        </div>

                        <div className="featured-block">
                            <div
                                className="inner-box wow fadeInRight animated"
                                data-wow-delay="0ms"
                                data-wow-duration="1500ms"
                                style={{
                                    visibility: "visible",
                                    animationDuration: "1500ms",
                                    animationDelay: "0ms",
                                    animationName: "fadeInRight",
                                }}
                            >
                                <div className="why-icon-box" style={{ background: "orange" }}>
                                    <img src={iconimage} alt="" />
                                </div>
                                <h5>
                                    <a href="#">Human Resource</a>
                                </h5>
                                <div className="text">
                                    Business growth. The process of improving some measure of an
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="collaborate-section">
                <div className="auto-container">
                    <div className="row clearfix collaborate-flex">
                        <div className="image-column ">
                            <div
                                className="inner-column wow fadeInLeft animated"
                                data-wow-delay="0ms"
                                data-wow-duration="1500ms"
                                style={{
                                    visibility: "visible",
                                    animationDuration: "1500ms",
                                    animationDelay: "0ms",
                                    animationName: "fadeInLeft",
                                }}
                            >
                                <div
                                    className="image titlt"
                                    data-tilt=""
                                    data-tilt-max="4"
                                    style={{
                                        willChange: "transform",
                                        transform: "perspective(300px) rotateX(0deg) rotateY(0deg)",
                                    }}
                                >
                                    <img src={collaborateimg} alt="" />
                                </div>

                            </div>
                        </div>

                        <div className="content-column">
                            <div className="inner-column">
                                <div className="sec-title">
                                    <div className="title">Collaborate better</div>
                                    <h2>
                                        There are a lot of features <br /> insight
                                    </h2>
                                </div>

                                <div className="blocks-outer">
                                    <div className="progress-block">
                                        <div className="inner-box">
                                            <div className="upper-box">
                                                <span className="icon "><img src={collab1} alt="" /></span>
                                                Note that Important Stuff
                                            </div>
                                            <div className="text">
                                                Access Google’s unique insights and machine learning
                                                capabilities to help get the most out of your data.
                                            </div>
                                        </div>
                                    </div>

                                    <div className="progress-block">
                                        <div className="inner-box">
                                            <div className="upper-box">
                                                <span className="icon "><img src={collab2} alt="" /></span>
                                                Manage Users with Life State
                                            </div>
                                            <div className="text">
                                                Process and share your data quickly with an easy-to-use
                                                interface and shareable reports.
                                            </div>
                                        </div>
                                    </div>

                                    <div className="progress-block">
                                        <div className="inner-box">
                                            <div className="upper-box">
                                                <span className="icon "><img src={collab3} alt="" /></span>
                                                Assign tasks &amp; track progress
                                            </div>
                                            <div className="text">
                                                Process and share your data quickly with an easy-to-use
                                                interface and shareable reports.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>


    )
}
