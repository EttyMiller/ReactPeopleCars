import React from 'react';
import withRouter from '../withRouter';
import { Link } from 'react-router-dom';
import axios from 'axios';
import CarRow from '../components/CarRow';

class DeleteCars extends React.Component {

    state = {
        cars: [],
        searchedCars: [],
        searching: false
    }

    componentDidMount = async () => {
        const myBool = this.state.searching;
        const { data } = await axios.get(`/api/peoplecars/getcars?personId=${this.props.params.personId}`);

        this.setState({
            [myBool ? 'searchedCars' : 'cars']: data,
            searching: false
        });
    }

    onYesClick = async() => {
        await axios.post('/api/peoplecars/deletecars', this.state.cars);
        this.props.navigate('/');
    }

    searchOnChange = async (e) => {
        const text = e.target.value.toLowerCase();

        const filtered = this.state.cars.filter(c =>
            (`${c.make} ${c.model} ${c.year}`).toLowerCase().includes(text))

        this.setState({ searchedCars: filtered, searching: true })
    }

    render() {
        return <div className="container" style={{ marginTop: '80px' }} >
            <div style={{ backgroundColor: 'white', minHeight: '1000px', paddingTop: '10px' }} >
                <div className="row">
                    <div className="col-md-10">
                        <input type="text"
                            className="form-control form-control-lg"
                            placeholder="Search Cars"
                            onChange={this.searchOnChange} />
                    </div>
                    <div className="col-md-2">
                        <button className="btn btn-dark btn-lg w-100">Clear</button>
                    </div>
                </div>
                <div className="row mt-4">
                    <div className="col-md-12">
                        <table className="table table-hover table-striped table-bordered">
                            <thead>
                                <tr>
                                    <th>Make</th>
                                    <th>Model</th>
                                    <th>Year</th>
                                </tr>
                            </thead>
                            <tbody>
                                {this.state.searching
                                    ? this.state.searchedCars.map(c => <CarRow key={c.id} car={c} />)
                                    : this.state.cars.map(c => <CarRow key={c.id} car={c} />)
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-12">
                        <h3>Are you sure you want to delete all of these cars?</h3>
                    </div>
                    <div className="col-md-6" style={{ marginTop: '20px' }} >
                        <Link to="/" style={{ textDecoration: 'none' }} >
                            <button className="btn btn-primary btn-lg w-100">No</button>
                        </Link>
                    </div>
                    <div className="col-md-6" style={{ marginTop: '20px' }} >
                        <button className="btn btn-danger btn-lg w-100" onClick={this.onYesClick }>Yes</button>
                    </div>
                </div>
            </div>
        </div>
    }
}

export default withRouter(DeleteCars);

