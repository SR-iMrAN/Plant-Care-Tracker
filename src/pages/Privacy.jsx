import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
// import { Helmet } from "react-helmet-async";
import { toast } from 'react-toastify';

const Privacy = () => {
  const navigate = useNavigate();

  useEffect(() => {
    Swal.fire({
      title: "🔐 Privacy Policy",
      text: "We respect your privacy. Your data is secure and never shared without your consent.",
      icon: "warning",
      confirmButtonText: "Return to Home",
      confirmButtonColor: "#3085d6",
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/");
      }
    });
  }, [navigate]);

  return (
    <>
      {/* <Helmet>
        <title>Privacy | Event Explorer</title>
      </Helmet> */}
    </>
  );
};

export default Privacy;
