import { Link } from "react-router-dom";
import { ArrowLeft, MapPin } from "lucide-react";

function NotFound() {
  return (
    <div className="not-found-page">

      <div className="not-found-icon">
        <MapPin size={38} />
      </div>

      <p className="eyebrow">
        404 ERROR
      </p>

      <h1>
        Page Not Found
      </h1>

      <p className="not-found-text">
        Sorry, the page you are looking for does not
        exist or may have been moved.
      </p>

      <Link
        to="/dashboard"
        className="primary-btn"
      >
        <ArrowLeft size={17} />
        Back to Dashboard
      </Link>

    </div>
  );
}

export default NotFound;