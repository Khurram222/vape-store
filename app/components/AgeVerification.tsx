  'use client';

  import { useState, useEffect } from 'react';

  export default function AgeVerification() {
    const [isVerified, setIsVerified] = useState(false);

    useEffect(() => {
      const verified = localStorage.getItem('ageVerified');
      if (verified === 'true') {
        setIsVerified(true);
      }
    }, []);

    const handleVerify = () => {
      localStorage.setItem('ageVerified', 'true');
      setIsVerified(true);
    };

    if (isVerified) return null;

    return (
      <div className="fixed inset-0 z-[9999] bg-black/70 flex items-center justify-center">
        <div className="bg-white w-11/12 sm:w-[450px] mx-auto rounded-lg shadow-2xl p-6 text-center">
          <div className="bg-[#A80F16] text-white py-2.5 text-[13px] font-bold rounded-t-lg -mt-6 -mx-6 mb-4">
            AGE VERIFICATION
          </div>
          <img
            src="/assets/18-plus.jpg"
            alt="Vape Shop"
            className="w-40 mx-auto mb-4"
          />
        
          <p className="text-[13px] text-gray-700 mb-4 px-2">
            The products available on this site are <span className="font-bold">age-restricted and intended for adults of legal smoking age only.</span>
          </p>
          <p className="text-[13px] mb-4">
            By entering our website, you affirm that you are of legal smoking age in your jurisdiction and you agree to be Age Verified.
          </p>
          <div className="flex flex-wrap justify-around pb-4">
            <button
              onClick={handleVerify}
              className="w-10/12 sm:w-52 py-[7px] px-[15px] font-bold border border-[#A80F16] text-sm bg-[#A80F16] text-white uppercase rounded hover:bg-[#8a0c12] transition"
            >
              Yes, I am of legal age
            </button>
            <button
              onClick={() => window.location.href = 'https://google.com'}
              className="w-10/12 sm:w-44 py-[7px] px-[15px] mt-4 sm:mt-0 font-bold border border-gray-400 text-sm uppercase rounded hover:bg-gray-100 transition"
            >
              No, I don't agree
            </button>
          </div>
        </div>
      </div>
    );
  }