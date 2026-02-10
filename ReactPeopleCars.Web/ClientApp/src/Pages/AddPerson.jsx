import React, { useState } from 'react';
import withRouter from '../withRouter';
import axios from 'axios';

class AddPerson extends React.Component {
    state = {
        newPerson: {
            firstName: '',
            lastName: '',
            age: ''
        }
    }

    onTextChange = (e) => {
        const edited = { ...this.state.newPerson };
        edited[e.target.name] = e.target.value;
        this.setState({ newPerson: edited });
    }

    clearForm = () => {
        this.setState({
            newPerson: {
                firstName: '',
                lastName: '',
                age: ''
        }})
    }

    onSubmitClick = async() => {
        await axios.post("/api/peoplecars/addperson", this.state.newPerson);
        this.props.navigate('/')
    }

    render() {
        const { onTextChange, onSubmitClick } = this;
        const { firstName, lastName, age } = this.state.newPerson;
        return (<div className="container" style={{ marginTop: '60px' }} >
            <div style={{ minHeight: '1000px', paddingTop: '200px' }} >
                <div className="row">
                    <div className="col-md-6 offset-md-3 card bg-light p-4">
                        <h2>Add a New Person</h2>
                        <input type="text" className="form-control" name="firstName" placeholder="First Name" value={firstName} onChange={onTextChange} />
                        <br />
                        <input type="text" className="form-control" name="lastName" placeholder="Last Name" value={lastName} onChange={onTextChange} />
                        <br />
                        <input type="text" className="form-control" name="age" placeholder="Age" value={age} onChange={onTextChange} />
                        <br />
                        <button className="btn btn-primary btn-lg btn-block" onClick={onSubmitClick} >Submit</button>
                    </div>
                </div>
            </div>
        </div>)

    };
};
export default withRouter(AddPerson);

