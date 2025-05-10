import React, { Component } from 'react';
import '../css/Homepage.css';
import { BASEURL, callApi, setSession } from '../api';

export class Homepage extends Component {
  constructor() {
    super();
    this.userRegistration = this.userRegistration.bind(this);
    this.forgotPassword = this.forgotPassword.bind(this);
    this.signin = this.signin.bind(this);
  }

  showSignin = () => {
    let popup = document.getElementById("popup");
    let signin = document.getElementById("signin");
    let signup = document.getElementById("signup");
    let popupHeader = document.getElementById("popupHeader");

    popupHeader.innerHTML = "Login";
    signin.style.display = "block";
    signup.style.display = "none";
    popup.style.display = "block";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("responseDiv").innerHTML = "";
  }

  showSignup = () => {
    let popup = document.getElementById("popup");
    let signin = document.getElementById("signin");
    let signup = document.getElementById("signup");
    let popupHeader = document.getElementById("popupHeader");

    popupHeader.innerHTML = "SignUp";
    signin.style.display = "none";
    signup.style.display = "block";
    popup.style.display = "block";

    ["fullname", "email", "role", "signuppassword", "confirmpassword"].forEach(id => {
      document.getElementById(id).value = "";
    });
  }

  closeSignin = (event) => {
    if (event.target.id === "popup") {
      document.getElementById("popup").style.display = "none";
    }
  }

  userRegistration() {
    const fullname = document.getElementById("fullname");
    const email = document.getElementById("email");
    const role = document.getElementById("role");
    const signuppassword = document.getElementById("signuppassword");
    const confirmpassword = document.getElementById("confirmpassword");

    [fullname, email, role, signuppassword, confirmpassword].forEach(el => el.style.border = "");

    if (!fullname.value || !email.value || !role.value || !signuppassword.value || !confirmpassword.value) {
      [fullname, email, role, signuppassword, confirmpassword].forEach(el => {
        if (!el.value) el.style.border = "1px solid red";
      });
      return;
    }

    if (signuppassword.value !== confirmpassword.value) {
      signuppassword.style.border = "1px solid red";
      confirmpassword.style.border = "1px solid red";
      return;
    }

    const data = JSON.stringify({
      fullname: fullname.value,
      email: email.value,
      role: role.value,
      password: signuppassword.value
    });

    callApi("POST", `${BASEURL}users/signup`, data, this.getResponse);
  }

  getResponse(res) {
    let [code, msg] = res.split('::');
    alert(msg);
    if (code === "200") {
      document.getElementById("signin").style.display = "block";
      document.getElementById("signup").style.display = "none";
    }
  }

  forgotPassword() {
    const username = document.getElementById("username");
    const responseDiv = document.getElementById("responseDiv");

    username.style.border = "";
    if (!username.value) {
      username.style.border = "1px solid red";
      username.focus();
      return;
    }

    callApi("GET", `${BASEURL}users/forgotpassword/${username.value}`, "", this.forgotPasswordResponse);
  }

  forgotPasswordResponse(res) {
    const [code, msg] = res.split("::");
    const responseDiv = document.getElementById("responseDiv");
    responseDiv.innerHTML = `<br/><br/><label style='color:${code === "200" ? "green" : "red"}'>${msg}</label>`;
  }

  signin() {
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const responseDiv = document.getElementById("responseDiv");

    username.style.border = "";
    password.style.border = "";
    responseDiv.innerHTML = "";

    if (!username.value || !password.value) {
      if (!username.value) username.style.border = "1px solid red";
      if (!password.value) password.style.border = "1px solid red";
      return;
    }

    const data = JSON.stringify({
      email: username.value,
      password: password.value
    });

    callApi("POST", `${BASEURL}users/signin`, data, this.signinResponse);
  }

  signinResponse(res) {
    const [code, msg] = res.split("::");
    const responseDiv = document.getElementById("responseDiv");
    if (code === "200") {
      setSession("csrid", msg, 1);
      window.location.replace("/dashboard");
    } else {
      responseDiv.innerHTML = `<br/><br/><label style='color:red'>${msg}</label>`;
    }
  }

  render() {
    return (
      <div className="base">
        <div id='popup' onClick={this.closeSignin}>
          <div className='popupWindow'>
            <div id='popupHeader'>Login</div>
            <div id='signin'>
              <label>Username:</label>
              <input type='text' id='username' />
              <label>Password:</label>
              <input type='password' id='password' />
              <div className='forgotPassword'>Forgot <label onClick={this.forgotPassword}>Password?</label></div>
              <button className='signinButton' onClick={this.signin}>Sign In</button>
              <div id='responseDiv'></div>
              <div className='div2'>Don't have an account? <label onClick={this.showSignup}>SIGNUP NOW</label></div>
            </div>

            <div id='signup'>
              <label>Full Name: </label>
              <input type='text' id='fullname' />
              <label>Email: </label>
              <input type='email' id='email' />
              <label>Select Role:</label>
              <select id='role'>
                <option value=''></option>
                <option value='1'>Studying</option>
                <option value='2'>Employee</option>
                <option value='3'>Older</option>
              </select>
              <label>Password:</label>
              <input type='password' id='signuppassword' />
              <label>Confirm Password:</label>
              <input type='password' id='confirmpassword' />
              <button onClick={this.userRegistration}>Register Now</button>
              <div>Already have an account? <span onClick={this.showSignin}>SIGN IN</span></div>
            </div>
          </div>
        </div>

        <div className="header">
          <div className="title"><span>Budget Planner</span></div>
          <img className="sign" src='/images/user.png' alt='Sign' onClick={this.showSignin} />
          <div className="signText" onClick={this.showSignin}><span>Sign-In</span></div>
          <div className="signText" onClick={this.showSignin}><span>Transactions</span></div>
          <div className="signText" onClick={this.showSignin}><span>MonthlyExpenses</span></div>
          <div className="signText" onClick={this.showSignin}><span>Savings</span></div>
          <div className="signText" onClick={this.showSignin}><span>Budget-Categories</span></div>
        </div>

        <div className="container">
          <div className='text1'>Your Ultimate Budget Planner</div>
          <div className='text2'>Manage your expenses wisely</div>
          <div className='text3'>Track income & spending with ease</div>
          <div className='text4'>
            <br />Our new free online tool helps you keep track of your money.
            <div className='text5'>
              <br />• Record all your spending<br />
              • Breakdown of your finances by category<br />
              • Personalized tips<br />
              • 5-10 mins to complete
            </div>
          </div>
          <div className='but' onClick={this.showSignin}><button>Start budget planner</button></div>
          <img className='budgetimage' src='/images/budget.jpg' alt='budget' />
          <div className='text6' onClick={this.showSignin}><span>BudgetPlanner</span></div>
        </div>

        <div className="footer">
          <div className="copy">Copyright © 2300032494 V Yasaswi KL University</div>
          <a href="https://www.facebook.com" target="_blank"><img className="face" src='/images/facebook.png' alt='Facebook' /></a>
          <a href="https://www.linkedin.com" target="_blank"><img className="link" src='/images/linkedin.png' alt='LinkedIn' /></a>
          <a href="https://www.twitter.com" target="_blank"><img className="twit" src='/images/twitter.png' alt='Twitter' /></a>
        </div>
      </div>
    );
  }
}

export default Homepage;
