import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Home.css';
import { Link } from 'react-router-dom';
import axios from 'axios';
import SearchPplBar from '../components/SearchPplBar';
import PersonRow from '../components/PersonRow';

class Home extends React.Component {

    state = {
        pplcars: [],
        searchedPpl: [],
        searching: false
    };

    componentDidMount() {
        this.refreshTable();
    }

    searchOnChange = async (e) => {
        const text = e.target.value.toLowerCase();

        const filtered = this.state.pplcars.filter(p =>
            (`${p.firstName} ${p.lastName} ${p.age}`).toLowerCase().includes(text))

        this.setState({ searchedPpl: filtered, searching: true })
    }

    refreshTable = async () => {
        const myBool = this.state.searching;
        const { data } = await axios.get("/api/peoplecars/getall");
        this.setState({
            [myBool ? 'searchedPpl' : 'pplcars']: data,
            searching: false
        });

    };

    render() {
        const { searchOnChange } = this;
        return (
            <div className="container" style={{ marginTop: '60px' }} >
                <div style={{ backgroundColor: 'white', minHeight: '1000px', paddingTop: '10px' }} >
                    <div className="row">
                        <SearchPplBar
                            onChange={searchOnChange}
                        />
                    </div>
                    <div className="row mt-3">
                        <div className="col-md-12" style={{ marginBottom: '20px' }} >
                            <Link to="/add-person" style={{ textDecoration: 'none' }} >
                                <button className="btn btn-success btn-lg w-100">Add Person</button>
                            </Link>
                        </div>
                    </div>
                    <div className="container mt-1">
                        <table className="table table-hover table-striped table-bordered">
                            <thead>
                                <tr>
                                    <th>First Name</th>
                                    <th>Last Name</th>
                                    <th>Age</th>
                                    <th>Car Count</th>
                                    <th>Add Car</th>
                                    <th>Delete Cars</th>
                                </tr>
                            </thead>
                            <tbody>
                                    {this.state.searching
                                        ? this.state.searchedPpl.map(p => <PersonRow key={p.id} person={p} />)
                                        : this.state.pplcars.map(p => <PersonRow key={p.id} person={p} />)
                                    }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    }
}

export default Home;