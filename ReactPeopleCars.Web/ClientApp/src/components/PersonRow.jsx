import { Link } from 'react-router-dom';

export default function PersonRow({ person }) {
    const { id, firstName, lastName, age, myCars } = person;
    return <>
        <tr>
            <td>{firstName}</td>
            <td>{lastName}</td>
            <td>{age}</td>
            <td>{myCars.length}</td>
            <td>
                <Link to={`/add-car/${id}`}>
                    <button className="btn btn-primary">Add Car</button>
                </Link>
            </td>
            <td>
                <Link to={`/delete-cars/${id}`}>
                    <button className="btn btn-danger">Delete Cars</button>
                </Link>
            </td>
        </tr>
    </>
}