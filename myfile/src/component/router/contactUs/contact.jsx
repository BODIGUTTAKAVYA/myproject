import React from "react";
import "./contact.css"
function Contact() {
    return (
        <>
        <div className="contactmain">
  <div className="contact">
                <div className="contactdata">

                </div>
                <div className="box">
                    <h1 className="contacth1">Get in Touch</h1>
                    <p className="contactpara">Nunc erat cursus tellus gravida</p>
                    <div className="flex">
                        <div className="contactflex">
                            <label htmlFor="">FIRST NAME</label>
                            <input type="text" placeholder="Please enter first name" />
                        </div>
                        <div className="contactflex">
                            <label htmlFor="">LAST NAME</label>
                            <input type="text" placeholder="Please enter last name" />
                        </div>
                    </div>
                    <div className="flex">
                        <div className="contactflex">
                            <label htmlFor="">EMAIL</label>
                            <input type="text" placeholder="Please enter email" />
                        </div>
                        <div className="contactflex" style={{ paddingLeft: "60px" }}>
                            <label htmlFor="">PHONE NUMBER</label>
                            <input type="text" placeholder="Please enter phone number" />
                        </div>

                    </div>
                    <label htmlFor="">
                        WHAT DO YOU HAVE IN MIND
                    </label><br />
                    <textarea name="get" placeholder="please enter query..">
                    </textarea>
                    <button className="contactbutton">submit</button>

                </div><br /><br /><br /><br /><br />

                <div className="logos">
                    <i class="bi bi-twitter" style={{ fontSize: "20px" }}></i>
                    <i class="bi bi-facebook" style={{ fontSize: "20px" }}></i>
                    <i class="bi bi-google" style={{ fontSize: "20px" }}></i>
                    <i class="bi bi-instagram" style={{ fontSize: "20px" }}></i>
                </div>
            </div>
        </div>
          
        </>
    )
}
export default Contact;