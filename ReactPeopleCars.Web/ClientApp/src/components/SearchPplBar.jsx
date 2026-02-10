export default function SearchPplBar({ onChange }) {
    return <>
        <div className="col-md-10">
            <input type="text"
                className="form-control form-control-lg"
                placeholder="Search People"
                onChange={onChange} />
        </div>
        <div className="col-md-2">
            <button className="btn btn-dark btn-lg w-100">Clear</button>
        </div>
    </>
} 
