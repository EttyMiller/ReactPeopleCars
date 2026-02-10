import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Pages/Home';
import AddPerson from './Pages/AddPerson';
import AddCar from './Pages/AddCar';
import DeleteCars from './Pages/DeleteCars';
const App = () => {
    return (
        <Layout>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/add-person' element={<AddPerson />} />
                <Route path='/add-car/:personId' element={<AddCar />} />
                <Route path='/delete-cars/:personId' element={<DeleteCars /> } />
            </Routes>
        </Layout>
    );
}

export default App;