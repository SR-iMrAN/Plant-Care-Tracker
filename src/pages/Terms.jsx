import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
// import { Helmet } from 'react-helmet-async';

const Terms = () => {
  const navigate = useNavigate();

  useEffect(() => {
    Swal.fire({
      title: '📃 Terms & Conditions',
      text: 'By using Event Explorer, you agree to our rules, guidelines, and platform behavior expectations.',
      icon: 'info',
      confirmButtonText: 'Return to Home',
      confirmButtonColor: '#3085d6',
      allowOutsideClick: false,  // optional: disables clicking outside to dismiss
    }).then((result) => {
      if (result.isConfirmed) {
        navigate("/");
      }
    });
  }, [navigate]);

  return (
    <>
     {/* <Helmet>
  <title>Terms | Event Explorer</title>
</Helmet> */}
    </>
  );
};


export default Terms;
