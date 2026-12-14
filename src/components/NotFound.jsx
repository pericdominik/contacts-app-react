import { Link } from "react-router-dom"

const NotFound = () => {
    return (
        <div>
            <h1>Page Not Exsist</h1>
            <Link to="/contacts">Go to Contacts Page</Link>
        </div>
    )
}

export default NotFound;