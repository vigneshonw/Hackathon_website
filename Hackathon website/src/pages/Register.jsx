import React from 'react'
import { Rhead } from '../Components/Register/Rhead'
import Rins from '../Components/Register/Rins'
import Rform from '../Components/Register/Rform'
import {Rdetails} from '../Components/Register/Rdetails'
const Register = () => (
  <div className="container">
    {/* <h1>Register</h1>1 */}
    <Rhead />
    <Rins />
    <Rform />
  <Rdetails />
    
  </div>
)

export default Register